# SEO Implementation Report: Vishal Healthcare Laboratory

Website: https://vishalhealthcarelab.in/ | Hosting: GitHub Pages (static) | Last updated: 13 December 2026

## 1. Completion status

| Area | Status | Notes |
|---|---|---|
| Homepage on-page SEO (title, description, canonical, OG, Twitter, lang en-IN) | Done | Unique title and description |
| Detail pages for 11 tests and 6 packages (17 pages) | Done | Unique title, description, H1, canonical, breadcrumb, ALT text, CTA, related links |
| Photo images (SEO filenames, WebP + JPG, ALT text, lazy loading) | Done | Card photos are real `<img>` elements with ALT text, so Google Images can index them |
| Why Choose Us photos (6) | Done | SEO filenames and ALT text |
| robots.txt | Done | Allows all, points to sitemap |
| sitemap.xml | Done | 18 canonical URLs, with image entries for the detail pages and homepage photos |
| llms.txt | Done | Business summary and page list. Does not guarantee AI indexing or ranking |
| 404.html | Done | noindex |
| Structured data (homepage and detail pages) | Done | Validated JSON-LD. No ratings, prices, reviews or credentials were invented |
| Internal linking | Done | Cards link to detail pages, footer and header links, related tests on each page |
| Crawlable fallback text | Done | `<noscript>` link lists for services, packages and Why Choose Us |
| About Us, Contact Us, Offers, Health Packages, Diagnostic Laboratory Services as separate pages | Not done | These remain sections of the homepage to keep the existing design and URLs. See section 5 |
| Privacy Policy and Terms pages | Not done | Footer links point to `#privacy` and `#terms`, which do not exist. Needs your policy text |
| Pages for "Home Blood Sample Collection" and "Full Body Checkup" | Not done | Needs confirmation that these are offered. See section 5 |
| Google Search Console and Bing setup | Your action | Steps in section 8 and 9 |
| Real-user speed (Core Web Vitals) | Not measured | No field data available. Test with PageSpeed Insights after deploy |

## 2. Page-wise title and description

| # | Test / package | URL | SEO title | Meta description |
|---|---|---|---|---|
| 1 | Complete Blood Count (CBC) | `services/complete-blood-count-cbc-panipat.html` | CBC Test in Panipat | Vishal Healthcare Laboratory (50 chars) | Complete Blood Count (CBC) test in Panipat at Vishal Healthcare Laboratory, Krishna Nagar. Checks blood cell counts for routine health checks. Call +91 82957 15011. (164 chars) |
| 2 | Blood Sugar Testing | `services/blood-sugar-testing-panipat.html` | Diabetes Blood Sugar Test in Panipat | Vishal Healthcare Lab (60 chars) | Blood sugar (glucose) testing in Panipat at Vishal Healthcare Laboratory. Supports diabetes screening and monitoring. Visit Krishna Nagar or call +91 82957 15011. (162 chars) |
| 3 | Lipid Profile | `services/lipid-profile-test-panipat.html` | Lipid Profile Test in Panipat | Vishal Healthcare Laboratory (60 chars) | Lipid profile (cholesterol and triglyceride) test in Panipat at Vishal Healthcare Laboratory. Assesses heart health markers. Call +91 82957 15011 to enquire. (157 chars) |
| 4 | Liver Function Test (LFT) | `services/liver-function-test-panipat.html` | Liver Function Test (LFT) in Panipat | Vishal Healthcare Lab (60 chars) | Liver function test (LFT) in Panipat at Vishal Healthcare Laboratory. Checks common liver enzymes and proteins. Visit Krishna Nagar or call +91 82957 15011. (156 chars) |
| 5 | Kidney Function Test (KFT) | `services/kidney-function-test-panipat.html` | Kidney Function Test (KFT) in Panipat | Vishal Healthcare Lab (61 chars) | Kidney function test (KFT) in Panipat at Vishal Healthcare Laboratory. Assesses creatinine, urea and related kidney markers. Call +91 82957 15011 to enquire. (157 chars) |
| 6 | Thyroid Profile | `services/thyroid-profile-test-panipat.html` | Thyroid Test in Panipat | Vishal Healthcare Laboratory (54 chars) | Thyroid profile test in Panipat at Vishal Healthcare Laboratory. Checks thyroid hormone levels that influence energy and metabolism. Call +91 82957 15011. (154 chars) |
| 7 | Urine Examination | `services/urine-examination-panipat.html` | Urine Test in Panipat | Vishal Healthcare Laboratory (52 chars) | Urine examination (urine test) in Panipat at Vishal Healthcare Laboratory. Screens for common signs of infection and other conditions. Call +91 82957 15011. (156 chars) |
| 8 | Vitamin Profile | `services/vitamin-profile-test-panipat.html` | Vitamin Profile Test in Panipat | Vishal Healthcare Lab (55 chars) | Vitamin profile test in Panipat at Vishal Healthcare Laboratory. Measures key vitamin levels to guide nutrition discussions with your doctor. Call +91 82957 15011. (163 chars) |
| 9 | Hemoglobin Testing | `services/hemoglobin-testing-panipat.html` | Hemoglobin Test in Panipat | Vishal Healthcare Laboratory (57 chars) | Hemoglobin test in Panipat at Vishal Healthcare Laboratory. Checks haemoglobin levels to help identify anaemia. Visit Krishna Nagar or call +91 82957 15011. (156 chars) |
| 10 | Routine Blood Investigations | `services/routine-blood-investigations-panipat.html` | Blood Test in Panipat | Vishal Healthcare Laboratory (52 chars) | Routine blood tests in Panipat at Vishal Healthcare Laboratory. Common blood investigations ordered during routine health checks. Call +91 82957 15011. (151 chars) |
| 11 | Preventive Health Checkups | `services/preventive-health-checkup-panipat.html` | Preventive Health Checkup in Panipat | Vishal Healthcare Lab (60 chars) | Preventive health checkups in Panipat at Vishal Healthcare Laboratory. Testing to support early detection and everyday wellness. Call +91 82957 15011. (150 chars) |
| 12 | Basic Health Checkup | `services/basic-health-checkup-panipat.html` | Basic Health Checkup in Panipat | Vishal Healthcare Lab (55 chars) | Basic health checkup package in Panipat at Vishal Healthcare Laboratory. A starting point for routine health screening. Enquire at +91 82957 15011. (147 chars) |
| 13 | Complete Health Checkup | `services/complete-health-checkup-panipat.html` | Complete Health Checkup in Panipat | Vishal Healthcare Lab (58 chars) | Complete health checkup package in Panipat at Vishal Healthcare Laboratory. A broader set of investigations for a detailed overview. Call +91 82957 15011. (154 chars) |
| 14 | Diabetes Screening | `services/diabetes-screening-panipat.html` | Diabetes Screening in Panipat | Vishal Healthcare Lab (53 chars) | Diabetes screening in Panipat at Vishal Healthcare Laboratory. Blood sugar tests for people at risk or under monitoring. Call +91 82957 15011. (142 chars) |
| 15 | Heart Health Screening | `services/heart-health-screening-panipat.html` | Heart Health Screening in Panipat | Vishal Healthcare Lab (57 chars) | Heart health screening in Panipat at Vishal Healthcare Laboratory. Lipid and related tests for cardiovascular awareness. Call +91 82957 15011. (142 chars) |
| 16 | Women's Health Checkup | `services/womens-health-checkup-panipat.html` | Women's Health Checkup in Panipat | Vishal Healthcare Lab (57 chars) | Women's health checkup in Panipat at Vishal Healthcare Laboratory. Routine screening tailored to women's health needs. Call +91 82957 15011. (140 chars) |
| 17 | Senior Citizen Health Checkup | `services/senior-citizen-health-checkup-panipat.html` | Senior Citizen Health Checkup in Panipat | Vishal Healthcare Lab (64 chars) | Senior citizen health checkup in Panipat at Vishal Healthcare Laboratory. Routine screening suited to older adults. Call +91 82957 15011 to enquire. (148 chars) |

Homepage title: "Vishal Healthcare Laboratory | Diagnostic Lab in Panipat". Description: "Diagnostic laboratory services in Krishna Nagar, New Model Town, Panipat. Call +91 82957 15011."

No duplicate titles or descriptions across pages.

## 3. Image-wise filename and ALT text

| Test / package | New filename | Original upload | ALT text |
|---|---|---|---|
| Complete Blood Count (CBC) | `complete-blood-count-cbc-panipat.webp` (+ `.jpg`) | `Blood_Sample_in_Modern_Laboratory.png` | Gloved lab technician holding a blood sample tube in front of a screen showing red blood cells |
| Blood Sugar Testing | `blood-sugar-testing-panipat.webp` (+ `.jpg`) | `Finger-Prick_Glucose_Check_in_Clinic.png` | Clinic staff checking a patient's blood glucose with a finger-prick glucose meter |
| Lipid Profile | `lipid-profile-test-panipat.webp` (+ `.jpg`) | `Cardiology_Blood_Testing_Laboratory.png` | Blood sample tube held in front of a screen showing an illustrated heart and arteries |
| Liver Function Test (LFT) | `liver-function-test-panipat.webp` (+ `.jpg`) | `Liver_Diagnostics_Blood_Sample_Lab.png` | Blood sample tube held in front of a screen showing an illustrated liver |
| Kidney Function Test (KFT) | `kidney-function-test-panipat.webp` (+ `.jpg`) | `Kidney_Diagnostics_in_the_Laboratory.png` | Blood sample tube held in front of a screen showing illustrated kidneys |
| Thyroid Profile | `thyroid-profile-test-panipat.webp` (+ `.jpg`) | `Thyroid_Testing_in_a_Modern_Laboratory.png` | Blood sample tube held in front of a monitor showing an illustrated thyroid gland |
| Urine Examination | `urine-examination-panipat.webp` (+ `.jpg`) | `Urinalysis_Testing_in_the_Clinical_Laboratory.png` | Urine sample containers and a urine test strip being checked in a laboratory |
| Vitamin Profile | `vitamin-profile-test-panipat.webp` (+ `.jpg`) | `Vitamin_Testing_Lab_with_Healthy_Foods.png` | Blood sample tube beside fruits, nuts and a monitor showing vitamin icons A, B12, C, D and E |
| Hemoglobin Testing | `hemoglobin-testing-panipat.webp` (+ `.jpg`) | `Blood_Sample_Collection_in_Laboratory.png` | Blood sample tube held in a gloved hand, with racks of sample tubes in a laboratory |
| Routine Blood Investigations | `routine-blood-investigations-panipat.webp` (+ `.jpg`) | `Blood_Testing_in_a_Modern_Laboratory.png` | Blood sample tube held over a rack of colour-coded sample tubes in a laboratory |
| Preventive Health Checkups | `preventive-health-checkup-panipat.webp` (+ `.jpg`) | `Friendly_Clinic_Blood_Pressure_Check.png` | Lab staff checking a man's blood pressure with a stethoscope and cuff during a clinic visit |
| Basic Health Checkup | `basic-health-checkup-panipat.webp` (+ `.jpg`) | `Friendly_Blood_Test_in_Modern_Lab.png` | Lab staff taking a blood sample from a smiling man while a woman looks on in a laboratory |
| Complete Health Checkup | `complete-health-checkup-panipat.webp` (+ `.jpg`) | `Blood_Test_in_a_Modern_Clinic.png` | Lab staff drawing blood from a patient's arm, with a heart illustration on the monitor |
| Diabetes Screening | `diabetes-screening-panipat.webp` (+ `.jpg`) | `Glucose_Testing_in_the_Clinic.png` | Finger-prick blood glucose test being performed with a glucometer |
| Heart Health Screening | `heart-health-screening-panipat.webp` (+ `.jpg`) | `Cardiology_Blood_Testing_Laboratory.png` | Blood sample tube with an illustrated heart and artery on the monitor in a laboratory |
| Women's Health Checkup | `womens-health-checkup-panipat.webp` (+ `.jpg`) | `Warm_Consultation_in_a_Modern_Women_s_Clinic.png` | Doctor consulting a woman in a clinic, with an illustrated uterus model and blood sample tubes |
| Senior Citizen Health Checkup | `senior-citizen-health-checkup-panipat.webp` (+ `.jpg`) | `Warm_Consultation_at_the_Diagnostic_Lab.png` | Doctor consulting an older couple with a blood pressure monitor and sample tubes in a clinic |

Why Choose Us photos:

| Point | New filename | Original upload | Use |
|---|---|---|---|
| Convenient Location | `why-convenient-location-panipat.webp` (+ `.jpg`) | `Welcoming_Diagnostic_Centre_Entrance.png` | Shown in the Why Choose Us section |
| Patient-Focused Approach | `why-patient-focused-approach-panipat.webp` (+ `.jpg`) | `Doctor_Explaining_Test_Results_to_Couple.png` | Shown in the Why Choose Us section |
| Accessible Laboratory Services | `why-accessible-laboratory-services-panipat.webp` (+ `.jpg`) | `Family_Smiles_at_a_Modern_Lab.png` | Shown in the Why Choose Us section |
| Convenient Enquiry Support | `why-convenient-enquiry-support-panipat.webp` (+ `.jpg`) | `Friendly_Clinic_Receptionist_at_Work.png` | Shown in the Why Choose Us section |
| Easy Contact and Appointment Enquiries | `why-easy-appointment-enquiries-panipat.webp` (+ `.jpg`) | `Friendly_Clinic_Reception_Guidance.png` | Shown in the Why Choose Us section |
| Convenient Operating Hours | `why-convenient-operating-hours-panipat.webp` (+ `.jpg`) | `Friendly_Clinic_Reception_Exchange.png` | Shown in the Why Choose Us section |

Notes:
- Lipid Profile and Heart Health Screening both use the cardiology photo, because 17 cards need 16 photos. They sit in different sections.
- Every photo is captioned "Illustrative image." These look like generated illustrations, so do not present them as your own staff, equipment or premises.

## 4. Technical checks performed

- All JSON-LD blocks parse as valid JSON.
- Sitemap is valid XML. Its 18 URLs match the canonical tags on the pages, and each URL returns a page.
- Every internal link and image path resolves, except the two Privacy and Terms links (section 5).
- Every image has ALT text, and no two pages share a title or description.
- Pages have one H1 each.
- Browser test on the local file: all 23 card photos load, and clicking a photo opens the full size viewer. No missing assets and no JavaScript errors.
- Header fits on a 1280 px laptop screen. Mobile menu shows the social icons with no horizontal overflow.

## 5. Items that still need your input

1. **Privacy Policy and Terms.** Send the text and I will add the pages and fix the footer links.
2. **About Us, Contact, Offers, Health Packages, Diagnostic Laboratory Services.** Right now these are sections of the homepage. Confirm whether you want separate pages. If so, I will create them. Offers content will come from your offer posters, so prices and terms stay accurate.
3. **Home Blood Sample Collection.** Confirm whether you offer home collection. Your site mentions free home collection only on some vitamin offers.
4. **Full Body Checkup.** Your offers list a Full Body Health Check-up (P416) with price on enquiry. Tell me if you want a dedicated page.
5. **Medical review.** The test descriptions use general information and say results must be interpreted by a doctor. Have your medical team check the wording before publishing.
6. **Google Business Profile.** Make sure its name, address, phone and website match the schema values.

## 6. GitHub Pages deployment

1. Replace the repository contents with the files in this package. Keep the `CNAME` file.
2. Commit and push to the branch Pages uses (usually `main`).
3. In **Settings > Pages**, confirm the source branch and root folder, and turn on **Enforce HTTPS**.
4. After 1 to 5 minutes, check:
   - https://vishalhealthcarelab.in/sitemap.xml
   - https://vishalhealthcarelab.in/robots.txt
   - https://vishalhealthcarelab.in/llms.txt
   - https://vishalhealthcarelab.in/services/lipid-profile-test-panipat.html
   - https://vishalhealthcarelab.in/does-not-exist (should show the 404 page)

## 7. Google Search Console

1. Go to search.google.com/search-console and add the property `https://vishalhealthcarelab.in/`.
2. Verify ownership with a DNS TXT record (recommended) or the HTML tag method.
3. Open **Sitemaps**, enter `sitemap.xml`, and submit. Confirm it reads "Success".
4. Open **URL Inspection**, enter the homepage and each detail page, and click **Request indexing**. Do this in batches.
5. Check the **Pages** report after a few days and fix any errors it lists.

Google decides indexing and ranking. Submitting these files speeds up discovery but does not guarantee results.

## 8. Bing Webmaster Tools and IndexNow

1. Go to bing.com/webmasters. The quickest route is **Import from Google Search Console**.
2. If adding manually, verify the site and submit `https://vishalhealthcarelab.in/sitemap.xml`.
3. **IndexNow** notifies Bing and other participating engines about changes. The key file is already on the site.
   - Key: `cd13a9911ce588bc004c4bd4d218cc5f`
   - Key file: https://vishalhealthcarelab.in/cd13a9911ce588bc004c4bd4d218cc5f.txt
   - Notify one URL: `https://api.indexnow.org/indexnow?url=https://vishalhealthcarelab.in/services/lipid-profile-test-panipat.html&key=cd13a9911ce588bc004c4bd4d218cc5f`
4. Notify again after you change content. IndexNow signals changes but does not guarantee indexing.
