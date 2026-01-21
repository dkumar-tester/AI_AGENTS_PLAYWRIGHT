const { test, expect } = require('@playwright/test');

test('Navigate to SEBI URL and extract data', async ({ page }) => {
  // Navigate to the SEBI URL
  await page.goto('https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=14', {
    waitUntil: 'domcontentloaded',
    timeout: 60000 // 60 seconds timeout
  });

  // Wait for the table to be visible
  await page.waitForSelector('.fixed-table-body.card-table', { timeout: 60000 });

  // JavaScript to execute in the browser context
  const script = async () => {
    const expectedFields = [
      "Name",
      "Registration No.",
      "E-mail",
      "Telephone",
      "Fax No.",
      "Address",
      "Contact Person",
      "Correspondence Address",
      "Validity"
    ];

    const TOTAL_LOOPS = 3;
    const WAIT_TIME = 3000; // milliseconds

    // Print CSV header once
    console.log(expectedFields.join(","));

    for (let page = 1; page <= TOTAL_LOOPS; page++) {
      console.log(`--- PAGE ${page} ---`);

      const cards = document.querySelectorAll(".fixed-table-body.card-table");

      cards.forEach(card => {
        const rowData = {};

        // Initialize empty values
        expectedFields.forEach(f => rowData[f] = "");

        const views = card.querySelectorAll(".card-view");

        views.forEach(view => {
          const titleEl = view.querySelector(".title span");
          const valueEl = view.querySelector(".value span");

          if (!titleEl || !valueEl) return;

          const title = titleEl.textContent.trim();
          const value = valueEl.textContent.trim();

          if (expectedFields.includes(title)) {
            rowData[title] = value;
          }
        });

        const csvRow = expectedFields
          .map(f => `"${rowData[f]}"`)
          .join(",");

        console.log(csvRow);
      });

      // Click next page except last loop
      if (page < TOTAL_LOOPS) {
        const nextBtn = document.querySelector('a[title="Next"]'); // Use DOM methods in browser context

        if (!nextBtn) {
          console.log('Next button not found — stopping pagination.');
          break;
        }

        nextBtn.click(); // Click the button using DOM API

        // Wait for new data to load
        await new Promise(resolve => setTimeout(resolve, WAIT_TIME));
      }
    }

    console.log("✅ Data extraction completed");
  };

  // Execute the script in the browser context
  await page.evaluate(script);
});