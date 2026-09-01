# Reference Test Datasets

Use these datasets to copy and paste directly into the Live JSON text area to test the dynamic form rendering capabilities of the engine.

---

## 1. Minimal Dataset (Single Element)
*Use this configuration to verify a basic, clean form layout with a single tracking entry.*

```json
{
  "claimNo": "20042047",
  "workerName": "Madeleine Willson",
  "appID": "712041",
  "submittedDate": "March 28, 2024 20:43",
  "prescriptionDrugs": [
    {
      "drugName": "Naproxen 500mg",
      "prescriptionDate": "February 28, 2024",
      "datePurchased": "February 29, 2024",
      "providerName": "Dr. Best",
      "paidAmount": "\$20.00"
    }
  ],
  "otcDrugs": [
    {
      "drugName": "Advil Liqui-Gels",
      "datePurchased": "March 28, 2024",
      "paidAmount": "\$8.00",
      "sellerName": "Shoppers Drug Mart",
      "reason": "Pain relief"
    }
  ],
  "medicalSupplies": [
    {
      "itemPurchased": "Tensor Joint Wrap",
      "datePurchased": "February 28, 2024",
      "wasPrescribed": "Yes",
      "healthcareProviderName": "Dr. Best",
      "paidAmount": "\$10.00",
      "sellerName": "Shoppers Drug Mart"
    }
  ],
  "parking": [
    {
      "address": "333 St Mary Ave, Winnipeg",
      "date": "March 28, 2024",
      "paidAmount": "\$10.00",
      "meterUsed": "yes"
    }
  ],
  "mileage": [
    {
      "travelDate": "March 28, 2024",
      "fromAddress": "Home Residence",
      "toAddress": "Dr. Best Clinic",
      "totalKm": "15"
    }
  ]
}
```

---

## 2. Heavy Dataset (10 Dynamic Rows)
*Use this configuration to demonstrate loop parsing, structural expansion, and layout scaling.*

```json
{
  "claimNo": "20042047",
  "workerName": "Madeleine Willson",
  "appID": "712041",
  "submittedDate": "March 28, 2024 20:43",
  "prescriptionDrugs": [
    { "drugName": "Naproxen 500mg", "prescriptionDate": "Feb 28, 2024", "datePurchased": "Feb 29, 2024", "providerName": "Dr. Best", "paidAmount": "\$20.00" },
    { "drugName": "Amoxicillin 250mg", "prescriptionDate": "Mar 05, 2024", "datePurchased": "Mar 06, 2024", "providerName": "Dr. Evans", "paidAmount": "\$45.50" },
    { "drugName": "Gabapentin 300mg", "prescriptionDate": "Mar 12, 2024", "datePurchased": "Mar 12, 2024", "providerName": "Dr. Best", "paidAmount": "\$32.10" },
    { "drugName": "Cyclobenzaprine 10mg", "prescriptionDate": "Mar 18, 2024", "datePurchased": "Mar 19, 2024", "providerName": "Dr. Best", "paidAmount": "\$18.75" },
    { "drugName": "Tramadol 50mg", "prescriptionDate": "Mar 25, 2024", "datePurchased": "Mar 26, 2024", "providerName": "Dr. Evans", "paidAmount": "\$28.40" },
    { "drugName": "Prednisone 5mg", "prescriptionDate": "Apr 02, 2024", "datePurchased": "Apr 03, 2024", "providerName": "Dr. Smith", "paidAmount": "\$12.30" },
    { "drugName": "Ibuprofen 600mg", "prescriptionDate": "Apr 09, 2024", "datePurchased": "Apr 10, 2024", "providerName": "Dr. Best", "paidAmount": "\$15.00" },
    { "drugName": "Methocarbamol 500mg", "prescriptionDate": "Apr 14, 2024", "datePurchased": "Apr 15, 2024", "providerName": "Dr. Evans", "paidAmount": "\$22.15" },
    { "drugName": "Meloxicam 15mg", "prescriptionDate": "Apr 20, 2024", "datePurchased": "Apr 21, 2024", "providerName": "Dr. Smith", "paidAmount": "\$30.50" },
    { "drugName": "Acetaminophen-Codeine", "prescriptionDate": "Apr 25, 2024", "datePurchased": "Apr 26, 2024", "providerName": "Dr. Best", "paidAmount": "\$19.80" }
  ],
  "otcDrugs": [
    { "drugName": "Advil Liqui-Gels", "datePurchased": "Mar 28, 2024", "paidAmount": "\$8.00", "sellerName": "Shoppers Drug Mart", "reason": "Pain relief" },
    { "drugName": "Tylenol Extra Strength", "datePurchased": "Apr 02, 2024", "paidAmount": "\$14.99", "sellerName": "Rexall", "reason": "Fever management" },
    { "drugName": "Robaxacet Platinum", "datePurchased": "Apr 10, 2024", "paidAmount": "\$24.50", "sellerName": "Walmart Pharmacy", "reason": "Muscle spasms" },
    { "drugName": "Voltaren Emulgel", "datePurchased": "Apr 15, 2024", "paidAmount": "\$19.95", "sellerName": "Shoppers Drug Mart", "reason": "Inflammation" },
    { "drugName": "Aleve 220mg", "datePurchased": "Apr 22, 2024", "paidAmount": "\$11.25", "sellerName": "London Drugs", "reason": "Joint stiffness" },
    { "drugName": "Motrin IB Tablets", "datePurchased": "May 01, 2024", "paidAmount": "\$9.50", "sellerName": "Rexall", "reason": "Headache" },
    { "drugName": "Bayer Aspirin", "datePurchased": "May 05, 2024", "paidAmount": "\$6.99", "sellerName": "Walmart Pharmacy", "reason": "General soreness" },
    { "drugName": "Excedrin Tension", "datePurchased": "May 12, 2024", "paidAmount": "\$13.40", "sellerName": "Shoppers Drug Mart", "reason": "Neck pain" },
    { "drugName": "Biofreeze Gel", "datePurchased": "May 18, 2024", "paidAmount": "\$16.25", "sellerName": "London Drugs", "reason": "Sore back" },
    { "drugName": "Salonpas Patches", "datePurchased": "May 25, 2024", "paidAmount": "\$10.50", "sellerName": "Rexall", "reason": "Shoulder strain" }
  ],
  "medicalSupplies": [
    { "itemPurchased": "Tensor Joint Wrap", "datePurchased": "Feb 28, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Best", "paidAmount": "\$10.00", "sellerName": "Shoppers Drug Mart" },
    { "itemPurchased": "Ice Pack Gel Complex", "datePurchased": "Mar 02, 2024", "wasPrescribed": "No", "healthcareProviderName": "", "paidAmount": "\$22.50", "sellerName": "Walmart Pharmacy" },
    { "itemPurchased": "Ergonomic Lumbar Cushion", "datePurchased": "Mar 14, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Evans", "paidAmount": "\$45.00", "sellerName": "Medical Supply Depot" },
    { "itemPurchased": "Kinesiology Sports Tape", "datePurchased": "Mar 29, 2024", "wasPrescribed": "No", "healthcareProviderName": "", "paidAmount": "\$15.99", "sellerName": "Rexall" },
    { "itemPurchased": "Ankle Support Brace", "datePurchased": "Apr 05, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Best", "paidAmount": "\$35.00", "sellerName": "London Drugs" },
    { "itemPurchased": "Compression Socks", "datePurchased": "Apr 12, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Smith", "paidAmount": "\$28.00", "sellerName": "Medical Supply Depot" },
    { "itemPurchased": "Heating Pad Electronic", "datePurchased": "Apr 19, 2024", "wasPrescribed": "No", "healthcareProviderName": "", "paidAmount": "\$39.99", "sellerName": "Walmart Pharmacy" },
    { "itemPurchased": "Wrist Splint Guard", "datePurchased": "Apr 26, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Evans", "paidAmount": "\$24.50", "sellerName": "Shoppers Drug Mart" },
    { "itemPurchased": "Crutch Comfort Pads", "datePurchased": "May 03, 2024", "wasPrescribed": "No", "healthcareProviderName": "", "paidAmount": "\$18.25", "sellerName": "Rexall" },
    { "itemPurchased": "Resistance Exercise Bands", "datePurchased": "May 10, 2024", "wasPrescribed": "Yes", "healthcareProviderName": "Dr. Smith", "paidAmount": "\$12.00", "sellerName": "London Drugs" }
  ],
  "parking": [
    { "address": "333 St Mary Ave, Winnipeg", "date": "Mar 28, 2024", "paidAmount": "\$10.00", "meterUsed": "yes" },
    { "address": "700 William Ave, Winnipeg", "date": "Apr 05, 2024", "paidAmount": "\$18.00", "meterUsed": "no" },
    { "address": "409 Taché Ave, Winnipeg", "date": "Apr 12, 2024", "paidAmount": "\$15.00", "meterUsed": "no" },
    { "address": "Downtown Clinic Parking", "date": "Apr 19, 2024", "paidAmount": "\$6.50", "meterUsed": "yes" },
    { "address": "Medical Center Parkade", "date": "Apr 26, 2024", "paidAmount": "\$12.00", "meterUsed": "no" },
    { "address": "Health Plaza Lots", "date": "May 03, 2024", "paidAmount": "\$8.00", "meterUsed": "yes" },
    { "address": "St. Boniface Hospital Garage", "date": "May 10, 2024", "paidAmount": "\$16.50", "meterUsed": "no" },
    { "address": "Physio Clinic Valet", "date": "May 17, 2024", "paidAmount": "\$20.00", "meterUsed": "no" },
    { "address": "Metropolitan Parking Deck", "date": "May 24, 2024", "paidAmount": "\$11.00", "meterUsed": "yes" },
    { "address": "Community Rehab Lot", "date": "May 31, 2024", "paidAmount": "\$5.25", "meterUsed": "yes" }
  ],
  "mileage": [
    { "travelDate": "Mar 28, 2024", "fromAddress": "Home Residence", "toAddress": "Dr. Best Clinic", "totalKm": "15" },
    { "travelDate": "Apr 05, 2024", "fromAddress": "Home Residence", "toAddress": "Health Sciences Centre", "totalKm": "34" },
    { "travelDate": "Apr 12, 2024", "fromAddress": "Home Residence", "toAddress": "St. Boniface Hospital", "totalKm": "28" },
    { "travelDate": "Apr 19, 2024", "fromAddress": "Home Residence", "toAddress": "Physiotherapy Hub", "totalKm": "12" },
    { "travelDate": "Apr 26, 2024", "fromAddress": "Home Residence", "toAddress": "Rehab Specialist Office", "totalKm": "22" },
    { "travelDate": "May 03, 2024", "fromAddress": "Home Residence", "toAddress": "Dr. Smith Office", "totalKm": "19" },
    { "travelDate": "May 10, 2024", "fromAddress": "Home Residence", "toAddress": "Radiology Imaging Center", "totalKm": "41" },
    { "travelDate": "May 17, 2024", "fromAddress": "Home Residence", "toAddress": "Medical Arts Building", "totalKm": "16" },
    { "travelDate": "May 24, 2024", "fromAddress": "Home Residence", "toAddress": "Wellness Assessment Lab", "totalKm": "30" },
    { "travelDate": "May 31, 2024", "fromAddress": "Home Residence", "toAddress": "Dr. Evans Clinic", "totalKm": "25" }
  ]
}
```
