// Extra guide text for each tool page: "about" paragraphs and practical tips.
// Shown below the tool, after the steps. Keys are tool slugs from lib/tools.js.
export const TOOL_CONTENT = {
  'days-between-dates': {
    about: [
      'Counting days by hand on a calendar is slow and easy to get wrong, especially across months of different lengths or a leap year. This calculator counts the exact number of calendar days between two dates, then shows the same span in weeks and in working days so you can plan around weekends.',
      'Use it as a countdown to a wedding, exam or launch date, to check how long ago an invoice was issued, or to work out how many business days a supplier has left to deliver. The result updates the moment you change either date.',
    ],
    tips: [
      'Contract and notice periods often say “including” or “excluding” the last day. Read the wording, then set the “Include end date” box to match.',
      'Business days skip Saturday and Sunday only. Subtract public holidays in your country yourself.',
      'To count backwards, put the later date first. The difference is the same either way.',
    ],
  },
  'random-number-generator': {
    about: [
      'People are bad at being random: asked to pick a number from 1 to 10, many choose 7. A random number generator removes that bias. This one uses your browser’s cryptographically secure random source, the same kind used to create encryption keys, rather than the predictable Math.random function.',
      'When you turn off repeats, the tool draws from the full range without replacement, so every number in the result is different and each one had an equal chance. That makes it suitable for raffles, classroom picks, random seating plans and sampling rows from a spreadsheet.',
    ],
    tips: [
      'For a giveaway, number your entries in the order they arrived, publish the list, then draw. Recording the screen makes the result easy to verify.',
      'To roll a six-sided die, set the range from 1 to 6. For two dice, generate two numbers with repeats allowed.',
      'To shuffle a list of 20 items, generate 20 numbers from 1 to 20 with no repeats and use them as the new order.',
    ],
  },
  'loan-calculator': {
    about: [
      'The interest rate on a loan offer says little on its own. What matters is the monthly payment you can afford and the total interest you will pay over the full term. This calculator uses the standard amortization formula that banks use for fixed-rate mortgages, car loans and personal loans.',
      'The amortization schedule shows how each year’s payments split between principal and interest. Early on most of the payment is interest; later most of it reduces the balance. Seeing that split makes it easier to compare a 15-year and a 30-year mortgage, or to judge whether paying extra early is worth it.',
    ],
    tips: [
      'Compare loans by total interest as well as monthly payment. A longer term lowers the payment but can double the interest.',
      'Mortgage payments quoted by lenders often include property tax and insurance. This calculator shows principal and interest only, so add those separately.',
      'Try the same loan at a rate 1% higher and lower to see how sensitive your budget is to rate changes.',
    ],
  },
  'bmi-calculator': {
    about: [
      'Body mass index is weight in kilograms divided by height in meters squared. It was designed for comparing large groups of adults, and health services still use it as a first, quick screening number because it needs only two measurements.',
      'The calculator shows your BMI, the standard adult category it falls into, and the weight range that corresponds to the 18.5–24.9 range for your height. It does not know your age, sex, muscle mass or waist size, so treat the number as a starting point for a conversation with a doctor, not as a verdict.',
    ],
    tips: [
      'Measure height without shoes and weight at the same time of day for consistent readings.',
      'Very muscular people often get a high BMI despite low body fat. Waist measurement adds useful context.',
      'Children and teenagers are assessed with age- and sex-specific BMI percentiles, not the adult categories shown here.',
    ],
  },
  'discount-calculator': {
    about: [
      'Sale signs are designed to feel generous, and percentages make it hard to see the real price at a glance. Enter the original price and the discount, and the calculator shows exactly what you pay and how much you save, with sales tax added if you want the checkout total.',
      'Shop owners can use it the other way round: try different discount levels on a product price to see what customers would pay and how much margin remains before setting up a promotion.',
    ],
    tips: [
      'Two discounts do not add up. 20% off followed by an extra 10% off is a 28% discount in total, not 30%.',
      'In most US states sales tax is charged on the discounted price, which is how this calculator applies it.',
      'Compare the sale price with the price at other stores, not only with the “original” price on the tag.',
    ],
  },
  'tip-calculator': {
    about: [
      'Working out a tip and splitting a bill in your head at the end of a meal is where mistakes happen. Enter the bill, choose a percentage and the number of people, and the calculator shows the tip, the total and each person’s share.',
      'The round-up option makes each share a whole amount, which is easier when paying with cash or sending money through an app. Any extra from rounding goes to the server.',
    ],
    tips: [
      'In US restaurants 15–20% of the pre-tax bill is typical for table service. Customs differ widely in other countries.',
      'For large groups, check the receipt first: many restaurants add an automatic service charge.',
      'If someone ordered much more than the others, split the shared items evenly and add individual items separately.',
    ],
  },
  'percentage-calculator': {
    about: [
      'Almost every everyday percentage question is one of three types: what is X% of a number, what percent one number is of another, and how much a value went up or down. This page puts all three calculators side by side so you can pick the one that matches your question.',
      'It is useful for test scores, price rises, salary increases, tax amounts and comparing figures in reports. Results update as you type, so you can try several numbers quickly.',
    ],
    tips: [
      'Percentage change always divides by the original value, not the new one.',
      'A change from 4% to 5% is a rise of 1 percentage point but an increase of 25 percent. Reports often mix these up.',
      'For the 10% shortcut, move the decimal point one place left, then double it for 20% or halve it for 5%.',
    ],
  },
  'age-calculator': {
    about: [
      'Exact age matters more often than you might think: visa and school applications, insurance quotes, retirement planning and age limits for sports or competitions all depend on it. This calculator gives the exact age in years, months and days, plus total days and weeks lived.',
      'You can also set the second date to any day in the past or future, for example to check how old someone will be on the date of an exam, or how old a relative was at a family event. It also shows the weekday of the birth date and the days left until the next birthday.',
    ],
    tips: [
      'Forms that ask for age “on” a specific date mean that date, not today. Set the second date accordingly.',
      'Some countries count age differently for legal purposes. Check the rule if the result is close to a limit.',
      'Dates are calculated in your browser and are not stored or sent anywhere.',
    ],
  },
  'compress-image': {
    about: [
      'Large images slow down websites, fill up email attachments and hit upload limits on forms. Most photos from a phone are several megabytes, but a version at 70–80% quality usually looks the same on screen at a fraction of the size.',
      'This compressor re-encodes your images on your own device and shows the new size before you download, so you can find the right balance between size and quality. Because nothing is uploaded, it is safe for private photos and documents.',
    ],
    tips: [
      'For web pages, aim for under 200 KB per photo. For email, under 1 MB per image is usually fine.',
      'WebP typically gives the smallest files and is supported by all modern browsers. Use JPG when a website or form does not accept WebP.',
      'Screenshots with large flat areas and text often compress better as PNG or WebP than as JPG.',
      'Resize very large photos first. A 4000-pixel-wide image is rarely needed on a website.',
    ],
  },
  'convert-image': {
    about: [
      'Different places want different image formats. Some upload forms accept only JPG, design work often needs PNG for transparency, and websites load faster with WebP. This converter changes the format in one step, for one image or many.',
      'Conversion runs in your browser, so there is no upload queue, no file limit and no account. When converting a transparent PNG to JPG, which has no transparency, the transparent areas are filled with white.',
    ],
    tips: [
      'Use PNG for logos, icons and screenshots that need sharp edges or transparency.',
      'Use JPG for photos when you need maximum compatibility.',
      'Use WebP for photos and graphics on your own website to cut file size.',
      'Converting a JPG to PNG does not restore detail lost to earlier compression; it only changes the container.',
    ],
  },
  'resize-image': {
    about: [
      'Every platform has its own preferred image dimensions, and uploading a huge photo where a small one is needed wastes space and bandwidth. This tool resizes images to an exact width and height in pixels, or by a percentage, with the aspect ratio locked by default so nothing gets stretched.',
      'It is handy for product photos that must match a store’s size rules, profile pictures, email attachments and blog images. Resizing happens on your device, so your photos stay private.',
    ],
    tips: [
      'Shrinking an image keeps it sharp. Enlarging it cannot add real detail and usually looks soft.',
      'For a website, resize to the largest size the image is actually displayed at, often 1200–1600 pixels wide for full-width photos.',
      'After resizing, run the image through the compressor for an even smaller file.',
    ],
  },
  'crop-image': {
    about: [
      'Cropping removes distracting edges and fits a photo to the shape a platform expects, such as a square post, a 4:5 portrait, a 16:9 thumbnail or a 9:16 story. Presets set the frame to the right ratio so you only need to choose which part of the picture to keep.',
      'The zoom and position sliders let you frame the subject precisely. Everything runs in your browser and nothing is uploaded.',
    ],
    tips: [
      'Leave a little space around faces and products; tight crops can look cramped on small screens.',
      'Follow the rule of thirds: place the main subject roughly a third of the way in from an edge.',
      'Crop first, then resize. Cropping a small image leaves fewer pixels and can look blurry.',
    ],
  },
  'remove-exif': {
    about: [
      'Photos taken with a phone usually carry hidden EXIF metadata: the camera model, the date and time and, if location services were on, the exact GPS coordinates. Anyone who downloads the original file can read that data, which can reveal where you live or work.',
      'This tool re-saves the image without its metadata and tells you whether EXIF or GPS data was found. Use it before posting photos on forums, sending pictures to buyers on marketplaces, or sharing images by email. The photos are processed on your device and never uploaded.',
    ],
    tips: [
      'Some social networks strip metadata when you upload, but email attachments, cloud file links and some messaging apps keep it.',
      'To stop location being saved in the first place, turn off location access for your camera app.',
      'The visible image is unchanged; only the hidden data is removed.',
    ],
  },
  'watermark-image': {
    about: [
      'A watermark shows who owns an image and discourages people from reusing it without credit. Photographers send watermarked proofs to clients, sellers mark product photos, and creators add their handle so shared images lead back to them.',
      'This tool adds a text watermark to one image or a whole batch, with control over position, size, opacity and color. The tiled option repeats the mark across the picture, which is much harder to crop out than a small corner mark.',
    ],
    tips: [
      'An opacity of 20–40% keeps the image visible while making the mark hard to ignore.',
      'Use your website or social handle rather than only your name so viewers can find you.',
      'Keep the original, unwatermarked files somewhere safe for paying clients.',
    ],
  },
  'merge-pdf': {
    about: [
      'Sending one PDF instead of five attachments is tidier for the person receiving it and easier to file. Merging is common for job applications, expense reports, scanned paperwork and book chapters.',
      'Many online PDF tools upload your documents to their servers. This one combines the files inside your browser, so contracts, bank statements and ID scans never leave your computer. Pages are copied as they are, so text stays selectable and quality is unchanged.',
    ],
    tips: [
      'Name your files with a number prefix (01, 02, 03) before adding them to get the right order quickly.',
      'If a PDF is password-protected, remove the protection in your PDF reader first.',
      'To leave out a page after merging, use the Remove PDF Pages tool.',
    ],
  },
  'split-pdf': {
    about: [
      'Often you only need part of a PDF: one page of a contract to sign, a chapter from a manual or a single invoice from a monthly statement. This tool copies the pages you choose into a new file and leaves the original untouched.',
      'You can mix single pages and ranges in one go, and the extracted pages keep their original quality, links and selectable text. The PDF is processed in your browser, never on a server.',
    ],
    tips: [
      'Page numbers refer to the position in the file, which can differ from the numbers printed on the pages.',
      'To get one file per page, extract each page separately.',
      'To remove a few pages instead of keeping a few, use Remove PDF Pages.',
    ],
  },
  'jpg-to-pdf': {
    about: [
      'Many forms, landlords and employers ask for documents as a PDF, while a phone camera produces JPG photos. This tool turns one or many images into a single PDF, one image per page, in the order you set.',
      'Choose “fit to image” to keep each page the size of the picture, or A4 and US Letter for documents that will be printed. The images are placed into the PDF on your device, so receipts and ID photos stay private.',
    ],
    tips: [
      'Photograph documents in good light, flat on a dark surface, for the cleanest result.',
      'Crop and rotate photos before converting so every page is straight.',
      'If the PDF is too large to email, compress the images first.',
    ],
  },
  'rotate-pdf': {
    about: [
      'Scanners and phone apps often save pages sideways or upside down. Rotating them in a PDF viewer only changes the view on your screen; the next person to open the file sees the same problem. This tool saves the rotation into the file itself.',
      'You can rotate every page or only the ones you list, which helps when a document mixes portrait and landscape pages. Processing happens in your browser, and page content is not re-compressed.',
    ],
    tips: [
      'Check which pages need turning before you start, then list them, for example 2, 5-7.',
      'Use 180° for pages that were scanned upside down.',
      'Open the downloaded file once to confirm every page reads the right way.',
    ],
  },
  'remove-pdf-pages': {
    about: [
      'Scanned documents often include blank pages, duplicates or cover sheets that you do not want to send. This tool deletes the pages you list and saves everything else as a new PDF, in the original order.',
      'The remaining pages are copied without re-compression, so text, images and links stay exactly as they were. Your original file is not changed, and nothing is uploaded.',
    ],
    tips: [
      'List pages by their position in the file, for example 1, 4-6.',
      'If you want to keep only a few pages, Split PDF is quicker.',
      'Keep the original file until you have checked the new one.',
    ],
  },
  'qr-code-generator': {
    about: [
      'A QR code lets people open a link, join a Wi-Fi network or send an email by pointing a phone camera at it. Many QR generators create “dynamic” codes that pass through their own redirect service; if that service shuts down or starts charging, every printed code breaks.',
      'This generator makes static codes: the link or text is stored in the pattern itself, so the code works for as long as the destination exists. You can change colors and download a PNG for screens or an SVG that scales cleanly for print.',
    ],
    tips: [
      'Keep strong contrast between the code and the background. Dark on light scans most reliably.',
      'For print, make the code at least 2 cm (about 0.8 inch) wide, and larger if people will scan it from a distance.',
      'Test the code with two different phones before printing a large batch.',
      'Shorter URLs produce simpler codes that scan faster.',
    ],
  },
  'og-image-generator': {
    about: [
      'When a link is shared on social networks or in messaging apps, the preview card shows the page’s Open Graph image. Pages without one get a random crop or no image at all, which makes the link easy to scroll past.',
      'This tool builds a 1200×630 image, the size most platforms expect, from your title, subtitle or price, colors and an optional logo or product photo. Download the PNG and set it as your page’s og:image.',
    ],
    tips: [
      'Keep the title short and large; previews are often shown small on phones.',
      'Leave some space around the edges, since some platforms crop the image slightly.',
      'After changing an image, platforms may show the old one for a while because they cache previews.',
    ],
  },
  'word-counter': {
    about: [
      'Essays, job applications, ad copy and social posts all come with length limits. The word counter updates as you type, showing words, characters with and without spaces, sentences and paragraphs, so you can trim or expand text before submitting it.',
      'It also estimates reading time and lists your most frequent words, which helps spot repetition and check that a keyword appears in an article. Your text stays in your browser and is never stored.',
    ],
    tips: [
      'Search results usually show around 150–160 characters of a meta description.',
      'If the same word appears far more than others, try a synonym in a few places.',
      'Word limits for applications usually include headings and references unless the instructions say otherwise.',
    ],
  },
  'lorem-ipsum-generator': {
    about: [
      'Lorem ipsum is scrambled Latin that has been used as placeholder text for centuries. It has the rough shape of real writing, with words of varied length, but nobody reads it, so people reviewing a design focus on layout and typography instead of the words.',
      'Generate the exact number of paragraphs, sentences or words you need, start with the classic opening line if you like, and copy it as plain text or wrapped in HTML paragraph tags.',
    ],
    tips: [
      'Replace placeholder text with real content before launch; leftover lorem ipsum on a live site looks unfinished.',
      'Test layouts with both short and long text to see how they cope with real content.',
      'Use HTML output when pasting straight into a template or CMS code view.',
    ],
  },
  'case-converter': {
    about: [
      'Retyping text to change its capitalization is tedious and error-prone. The case converter switches text between uppercase, lowercase, title case and sentence case in one click, and also turns phrases into the naming styles programmers use: camelCase, snake_case and kebab-case.',
      'Writers use it to tidy headlines and fix text typed with Caps Lock on. Developers use it to name variables, database columns and URL slugs consistently.',
    ],
    tips: [
      'Style guides differ on which small words stay lowercase in title case. Check yours for important headlines.',
      'kebab-case is the common choice for URL slugs and CSS class names.',
      'After converting to sentence case, check proper nouns such as names and brands.',
    ],
  },
  'unit-converter': {
    about: [
      'Recipes, product specs, travel plans and school work often mix metric and US units. This converter covers length, weight, volume, area and temperature, and shows the value in every other unit of the same kind at once, so you do not have to convert one pair at a time.',
      'Conversion factors use exact international definitions where they exist, such as 1 inch = 2.54 cm and 1 pound = 0.45359237 kg.',
    ],
    tips: [
      'US and UK cups, pints and gallons are different sizes. Check which a recipe uses.',
      'For temperature, a quick estimate from Celsius to Fahrenheit is double it and add 30; use the converter for exact values.',
      'Round results to a sensible number of digits for the job: a recipe needs fewer decimals than an engineering drawing.',
    ],
  },
  'diff-checker': {
    about: [
      'Spotting what changed between two versions of a document by eye is slow and unreliable. The diff checker compares the texts line by line and highlights removed lines in red and added lines in green.',
      'Use it to review edits to a contract, compare two configuration files, check what changed in a piece of code or find the difference between two lists. Comparison runs in your browser, so confidential text is never uploaded.',
    ],
    tips: [
      'Turn on “Ignore extra whitespace” when only spacing or indentation differs.',
      'For lists, sort both versions the same way first so the comparison shows real differences.',
      'Paste the older version on the left to read changes as additions and removals.',
    ],
  },
  'markdown-to-html': {
    about: [
      'Markdown lets you write formatted text with simple symbols, such as # for headings, * for lists and ** for bold, and it is used in README files, notes apps and many content systems. Websites and email templates need HTML, though.',
      'This converter turns Markdown into clean HTML with a live preview, so you can check the result before copying the code or downloading it as a file. It runs in your browser.',
    ],
    tips: [
      'Leave a blank line between paragraphs and before lists; otherwise they may merge.',
      'Use fenced code blocks (three backticks) for code so spacing is preserved.',
      'Check links in the preview before publishing.',
    ],
  },
  'json-formatter': {
    about: [
      'JSON from APIs and log files often arrives as one long line that is impossible to read. The formatter indents it so the structure is clear, and the validator points to the exact line and position of any syntax error.',
      'The minify option does the reverse, removing whitespace to make JSON smaller for storage or sending. Your data is processed in the browser, which matters when it contains customer records or API keys.',
    ],
    tips: [
      'The most common errors are trailing commas, single quotes instead of double quotes and missing quotes around keys.',
      'JSON does not allow comments. Remove them before validating.',
      'Format a response before comparing it with another in the diff checker; differences become much easier to see.',
    ],
  },
  'timestamp-converter': {
    about: [
      'Many systems store time as a Unix timestamp: the number of seconds since 1 January 1970 in UTC. That is easy for computers and meaningless to people. This converter shows the date for a timestamp in UTC, ISO 8601 and your local time zone, and converts dates back into timestamps.',
      'It detects whether a timestamp is in seconds or milliseconds and shows the current Unix time live, which helps when reading logs, debugging APIs or checking when a database record was created.',
    ],
    tips: [
      'A 10-digit timestamp is usually seconds; a 13-digit one is usually milliseconds.',
      'Store and exchange times in UTC, and convert to local time only for display.',
      'Systems that store timestamps as signed 32-bit numbers overflow in January 2038.',
    ],
  },
  'csv-to-json': {
    about: [
      'CSV is how spreadsheets export data and JSON is what web apps and APIs expect. This converter turns each row into a JSON object, using the header row for the keys, and handles the details that break simple scripts: quoted fields, commas inside values, line breaks in cells and semicolon or tab delimiters.',
      'Numbers can be converted to real numbers or kept as text. The conversion runs in your browser, so business data such as customer or sales lists is never uploaded.',
    ],
    tips: [
      'Save CSV from Excel as “CSV UTF-8” to keep accented characters intact.',
      'Keep number conversion off for ZIP codes, phone numbers and IDs with leading zeros.',
      'Check that every row has the same number of columns as the header.',
    ],
  },
  'json-to-csv': {
    about: [
      'API exports and app data usually come as JSON, but people analyse data in spreadsheets. This converter turns an array of objects into CSV with one column for every key found in any object, leaving cells empty where a value is missing.',
      'Commas and quotes inside values are escaped correctly, nested objects are kept as JSON text in a cell, and the downloaded file includes a byte-order mark so Excel reads accents and symbols correctly.',
    ],
    tips: [
      'If Excel shows everything in one column, try the semicolon delimiter; many European locales expect it.',
      'Flatten deeply nested data before converting if you need each field in its own column.',
      'Check the first few rows in a spreadsheet before sharing the file.',
    ],
  },
  'base64-encode-decode': {
    about: [
      'Base64 turns any data into plain letters, digits and a few symbols, so binary content can travel through systems built for text, such as JSON, email and URLs. It is used for data URLs in web pages, basic authentication headers and file attachments in APIs.',
      'This tool encodes text or files to Base64 and decodes Base64 back to text, with full UTF-8 support for emoji and non-English characters. Everything runs locally in your browser.',
    ],
    tips: [
      'Base64 is an encoding, not encryption. Anyone can decode it, so never use it to hide passwords.',
      'Encoded output is about 33% larger than the original.',
      'Small icons can be embedded in CSS or HTML as data URLs; large images are better served as normal files.',
    ],
  },
  'password-generator': {
    about: [
      'Reused and predictable passwords are behind most account takeovers. A long random password is far harder to guess or crack than a clever word with a few numbers added. This generator uses your browser’s cryptographically secure random source.',
      'Choose the length and which character types to include. The password exists only on your screen: it is not saved, logged or sent anywhere.',
    ],
    tips: [
      'Use at least 16 characters, and a different password for every account.',
      'Store passwords in a password manager rather than a document or notes app.',
      'Turn on two-factor authentication for email and banking accounts as well.',
    ],
  },
  'favicon-generator': {
    about: [
      'A favicon is the small icon in browser tabs, bookmarks and phone home screens. Different devices ask for different sizes, and a missing or blurry icon makes a site look unfinished.',
      'This tool creates the standard set from one square logo: 16×16 and 32×32 for browsers, 180×180 for Apple devices, and 192 and 512 for Android, along with the site.webmanifest file and the HTML tags to paste into your page. Your logo is processed in the browser.',
    ],
    tips: [
      'Simple, bold shapes work best at 16 pixels. Detailed logos often need a simplified mark.',
      'Use a transparent PNG at least 512×512 pixels as the source.',
      'Browsers cache favicons heavily; open the site in a private window to see the new one.',
    ],
  },
  'image-color-picker': {
    about: [
      'Designers often need the exact color from a logo, photo or screenshot, for a brand guide, a website theme or a matching graphic. Click any pixel in your image to get its HEX and RGB values, and the tool also extracts a palette of the image’s dominant colors.',
      'The image is read on your device and never uploaded.',
    ],
    tips: [
      'Zoom into small details before clicking to avoid picking a blended edge pixel.',
      'Compressed JPG images can shift colors slightly; use the original PNG or SVG logo when you can.',
      'Paste a picked color into the Color Converter to get HSL and check text contrast.',
    ],
  },
  'color-converter': {
    about: [
      'The same color can be written as HEX for websites, RGB for code and image tools, or HSL, which is easier for adjusting lightness and saturation. This converter translates between all three and shows a live preview.',
      'It also checks the contrast ratio against white and black text, so you can see whether a color is readable as a background or for text under accessibility guidelines.',
    ],
    tips: [
      'WCAG asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.',
      'To make a lighter or darker shade of a brand color, keep the HSL hue and saturation and change only the lightness.',
      'Three-digit HEX such as #f60 is shorthand for #ff6600.',
    ],
  },
};
