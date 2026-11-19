window.__EMBEDDED_PRIVATE_DATA__ = {
  "secretKey": "umesha2026",
  "privateProjects": [
    {
      "id": "bml-ecr-integration",
      "title": "Bank of Maldives (BML) – ECR & POS Integration",
      "subtitle": "4-Device Cross-Hardware Protocol Validation & Certification (Verifone X990 Family)",
      "category": "fintech",
      "categoryLabel": "FinTech / POS Testing",
      "company": "Bank of Maldives / Epic Lanka",
      "period": "2026 Nov",
      "technologies": ["Verifone X990 Series", "ECRLibrary.dll", "ISO 8583", "Win32 C++ DLL", "APDU Hex Logging"],
      "description": "Comprehensive manual testing and integration certification of the 7-transaction ECR lifecycle (Sale, Pre-Auth, Pre-Comp, Void, Refund, Reversal, Settlement) across Verifone X990 Pro+, X990 Pro, X990+, and X990 terminals.",
      "overview": "Validated end-to-end electronic cash register (ECR) communications, DLL binding, and dual-currency (USD 840 & MVR 462) settlement reconciliation between Verifone POS hardware and the Bank of Maldives acquiring switch.",
      "challenges": [
        "Binding the native ECRLibrary.dll to testing harness and testing EMV chip, contactless NFC, and magnetic stripe card interfaces.",
        "Simulating network cutouts and card pullouts within 300s timeout windows to verify automatic Auto-Reversal packet dispatching.",
        "Diagnosing and resolving host settlement out-of-balance defects (Response Code: 95) caused by unfinalized Pre-Auth transactions."
      ],
      "solutions": [
        "Constructed a structured 4-day cross-device test matrix verifying 12-digit minor-unit currency formatting and host response parsing (RRN, Auth Code, Invoice).",
        "Inspected real-time STX/ETX APDU packet framing in the Terminal Console Log to ensure message serialization.",
        "Verified batch reconciliation, dual-currency balancing, and certified 100% backward compatibility on legacy Verifone hardware."
      ],
      "badges": ["ECRLibrary.dll", "Verifone X990 Pro+", "Verifone X990 Pro", "Verifone X990+", "Verifone X990", "ISO 8583", "MVR / USD"],
      "links": {
        "github": null,
        "demo": null
      }
    }
  ],
  "privateExperiences": [
    {
      "company": "EPIC Technology Group",
      "systemName": "Bank of Maldives (BML) ECR Terminal Integration & Testing",
      "categoryTag": "Confidential Enterprise Project",
      "period": "2026 Nov",
      "technologies": ["Verifone X990 SDK", "ECRLibrary.dll", "ISO 8583", "Win32 C++", "Serial/USB", "MVR / USD Dual-Currency"],
      "contributions": [
        "Performed rigorous 4-day integration and manual functional testing across the entire Verifone X990 device family (X990 Pro+, X990 Pro, X990+, X990).",
        "Validated the complete 7-transaction financial lifecycle: Sale, Pre-Auth, Pre-Comp, Void, Refund, Reversal, and Settlement.",
        "Tested multi-currency minor-unit ISO formatting (USD 840 and BML MVR 462) and validated audit log exports using the ECR Terminal Tester UI.",
        "Diagnosed and resolved critical settlement out-of-balance errors (Resp: 95), securing certification for production merchant deployment."
      ]
    }
  ]
};
