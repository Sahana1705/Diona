/**
 * Sample JSON Data Payloads matching exact PDF document values
 */

const sampleWorkerProgressReport = {
    claimNo: "20042047",
    wpBadge: "WP",
    workerName: "Madeleine Willson",
    appId: "712041",
    submittedDate: "March 19, 2024 19:21",
    returnToWork: {
        selectedOption: "returned", // "not_missed" | "not_returned" | "returned"
        returnedDate: "March 15, 2024",
        workingStatus: "modified_reduced", // "full_reg" | "full_red" | "modified_reg" | "modified_red" | "other"
        workingOther: "",
        returnStatusComment: "Terrible. Testing Testing",
        expectedReturnDate: "",
        concernsComment: "",
        employerContact: "",
        employerContactDate: ""
    },
    recovery: {
        selectedOption: "fully_recovered", // "not_fully_recovered" | "fully_recovered"
        recoveryComments: ""
    },
    healthAndTreatment: {
        painScale: null, // 1 to 10
        treatmentStatus: null, // "not_continuing" | "continuing"
        providerType: "",
        lastTreatmentDate: "",
        lastTreatmentProvider: "",
        nextTreatmentDate: "",
        nextTreatmentProvider: "",
        chiroPhysioFrequency: "",
        medicationStatus: null, // "not_taking" | "taking"
        medicationName: "",
        exercisesStatus: null, // "not_doing" | "doing"
        exercisesList: ""
    },
    otherInformation: {
        additionalInfo: "No info Testing Testing"
    },
    certification: {
        certifiedTrue: true,
        privacyAcknowledged: true
    }
};

const sampleExpenseRequest = {
    claimNo: "20042047",
    workerName: "Madeleine Willson",
    appId: "712041",
    submittedDate: "March 28, 2024 20:43",
    prescriptionDrugs: [
        {
            drugName: "Naproxen",
            prescriptionDate: "February 28, 2024",
            datePurchased: "February 29, 2024",
            providerName: "Dr. Best",
            paidAmount: "$20.00"
        }
    ],
    otcDrugs: [
        {
            drugName: "Advil",
            datePurchased: "March 28, 2024",
            paidAmount: "$8.00",
            sellerName: "Shoppers Drug Mart",
            reason: "Pain"
        }
    ],
    medicalSupplies: [
        {
            itemPurchased: "Tensor",
            datePurchased: "February 28, 2024",
            prescribed: "Yes",
            providerName: "Dr. Best",
            paidAmount: "$10.00",
            sellerName: "Shoppers DrugMart"
        }
    ],
    parking: [
        {
            facilityAddress: "333 St Mary Ave, Winnipeg MB R3C4A5, Canada",
            date: "March 28, 2024",
            paidAmount: "$10.00",
            meterUsed: "yes",
            meterNumber: "12245"
        }
    ],
    mileage: [
        {
            appointmentDate: "March 28, 2024",
            facilityAddress: "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
            workplaceAddress: "WCB, 333 Broadway, Winnipeg MB R3C 4W3,Canada",
            roundTripKm: "20 km"
        }
    ],
    busOrTaxi: [
        {
            appointmentDate: "March 28, 2024",
            startingPointAddress: "",
            facilityAddress: "HSC Winnipeg Women’s Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada",
            busOrTaxi: "Bus",
            totalFarePaid: "$3.00"
        },
        {
            appointmentDate: "March 27, 2024",
            startingPointAddress: "25 Furby St, Winnipeg MB R3C2A2, Canada",
            facilityAddress: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada",
            busOrTaxi: "Taxi",
            totalFarePaid: "$15.00"
        }
    ],
    privacyAcknowledged: true
};
