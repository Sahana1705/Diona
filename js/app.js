/**
 * Application Engine for WCB Manitoba PDF Documents
 * Dynamic Renderer, Data Binding, UI Tabs, and Print Manager
 */

let currentFormType = 'progress'; // 'progress' | 'expense'
let currentData = { ...sampleWorkerProgressReport };

document.addEventListener('DOMContentLoaded', () => {
    initUI();
    renderCurrentForm();
});

function initUI() {
    const btnProgress = document.getElementById('btnTabProgress');
    const btnExpense = document.getElementById('btnTabExpense');
    const btnPrint = document.getElementById('btnPrint');
    const btnReset = document.getElementById('btnReset');
    const jsonInput = document.getElementById('jsonTextarea');

    btnProgress.addEventListener('click', () => {
        currentFormType = 'progress';
        btnProgress.classList.add('active');
        btnExpense.classList.remove('active');
        currentData = { ...sampleWorkerProgressReport };
        jsonInput.value = JSON.stringify(currentData, null, 2);
        renderCurrentForm();
    });

    btnExpense.addEventListener('click', () => {
        currentFormType = 'expense';
        btnExpense.classList.add('active');
        btnProgress.classList.remove('active');
        currentData = { ...sampleExpenseRequest };
        jsonInput.value = JSON.stringify(currentData, null, 2);
        renderCurrentForm();
    });

    btnPrint.addEventListener('click', () => {
        window.print();
    });

    btnReset.addEventListener('click', () => {
        if (currentFormType === 'progress') {
            currentData = { ...sampleWorkerProgressReport };
        } else {
            currentData = { ...sampleExpenseRequest };
        }
        jsonInput.value = JSON.stringify(currentData, null, 2);
        renderCurrentForm();
    });

    jsonInput.value = JSON.stringify(currentData, null, 2);

    jsonInput.addEventListener('input', () => {
        try {
            const parsed = JSON.parse(jsonInput.value);
            currentData = parsed;
            renderCurrentForm();
            jsonInput.style.borderColor = '#cbd5e1';
        } catch (e) {
            jsonInput.style.borderColor = '#ef4444';
        }
    });
}

function renderCurrentForm() {
    const docView = document.getElementById('documentView');
    if (currentFormType === 'progress') {
        docView.innerHTML = renderWorkerProgressReport(currentData);
    } else {
        docView.innerHTML = renderExpenseRequest(currentData);
    }
}

/* Helper Generators */

function renderHeader(title, claimNo, wpBadge = null) {
    const logoSvg = getWCBLogoSVG("185", "65");
    const wpBoxHtml = wpBadge ? `<div class="wp-badge-box">${wpBadge}</div>` : '';
    return `
        <div class="doc-header">
            <div class="logo-address-group">
                <div class="wcb-logo-container">
                    ${logoSvg}
                </div>
                <div class="wcb-address">
                    333 Broadway<br>
                    Winnipeg, MB R3C 4W3<br>
                    Phone: (204) 954-4321<br>
                    Toll Free: 1-855-954-4321<br>
                    wcb.mb.ca
                </div>
            </div>
            <div class="header-right">
                <div class="doc-title">${title}</div>
                <div class="claim-boxes">
                    <div class="claim-no-box">Claim No. ${claimNo || ''}</div>
                    ${wpBoxHtml}
                </div>
            </div>
        </div>
    `;
}

function renderFooter(appId, submittedDate, pageNum, totalPages) {
    return `
        <div class="doc-footer">
            <div class="footer-left">Worker App ID: ${appId || ''}</div>
            <div class="footer-right">
                <div>Submitted: ${submittedDate || ''}</div>
                <div>Page ${pageNum} of ${totalPages}</div>
            </div>
        </div>
    `;
}

function renderCheckbox(isChecked, labelText) {
    return `
        <div class="checkbox-option">
            <div class="custom-checkbox ${isChecked ? 'checked' : ''}"></div>
            <span>${labelText}</span>
        </div>
    `;
}

function renderUnderline(value, sublabel = '', minWidth = '140px') {
    const displayVal = value ? `<span class="dynamic-blue-text">${value}</span>` : '&nbsp;';
    const sublabelHtml = sublabel ? `<div class="fill-sublabel">${sublabel}</div>` : '';
    return `
        <span class="inline-fill-field" style="min-width: ${minWidth};">
            <div class="fill-value">${displayVal}</div>
            ${sublabelHtml}
        </span>
    `;
}

/* ----------------------------------------------------
   EXERCISE 1: WORKER PROGRESS REPORT (3 PAGES)
---------------------------------------------------- */
function renderWorkerProgressReport(data) {
    const rtw = data.returnToWork || {};
    const rec = data.recovery || {};
    const ht = data.healthAndTreatment || {};
    const oi = data.otherInformation || {};
    const cert = data.certification || {};

    // PAGE 1
    const page1Html = `
        <div class="page">
            <div class="page-content">
                ${renderHeader("Worker Progress Report", data.claimNo, data.wpBadge)}
                
                <div class="worker-intro-line">
                    <span class="dynamic-blue-text">${data.workerName || ''}</span> provided the following updates in relation to their claim:
                </div>

                <div class="section-title">Return to Work</div>

                <!-- Box 1: Select one RTW -->
                <div class="bordered-box">
                    <div class="box-label">Select one:</div>
                    <div class="checkbox-options-grid" style="display: grid; grid-template-columns: 1fr 1fr 1.3fr;">
                        ${renderCheckbox(rtw.selectedOption === 'not_missed', 'I have not missed time from work')}
                        ${renderCheckbox(rtw.selectedOption === 'not_returned', 'I have not returned to work')}
                        <div class="checkbox-option" style="align-items: center;">
                            <div class="custom-checkbox ${rtw.selectedOption === 'returned' ? 'checked' : ''}"></div>
                            <span>I returned to work on: ${renderUnderline(rtw.returnedDate, 'Date', '130px')}</span>
                        </div>
                    </div>
                </div>

                <!-- Box 2: Working status -->
                <div class="bordered-box">
                    <div class="box-label">I am working:</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 8px; margin-bottom: 8px;">
                        ${renderCheckbox(rtw.workingStatus === 'full_reg', 'Full duties, regular hours')}
                        ${renderCheckbox(rtw.workingStatus === 'full_red', 'Full duties, reduced hours')}
                        ${renderCheckbox(rtw.workingStatus === 'modified_reg', 'Modified duties, regular hours')}
                        ${renderCheckbox(rtw.workingStatus === 'modified_red', 'Modified duties, reduced hours')}
                    </div>
                    <div style="display: flex; align-items: flex-end;">
                        ${renderCheckbox(rtw.workingStatus === 'other', 'Other:')}
                        ${renderUnderline(rtw.workingOther, '', '420px')}
                    </div>
                </div>

                <!-- Box 3: My return to work is going -->
                <div class="bordered-box">
                    <div class="box-label">My return to work is going:</div>
                    <div class="dynamic-blue-text" style="min-height: 20px;">${rtw.returnStatusComment || ''}</div>
                </div>

                <!-- Line: Expect to return -->
                <div style="margin: 10px 0 6px 0;">
                    I expect to return to work on: ${renderUnderline(rtw.expectedReturnDate, 'Date', '180px')}
                </div>

                <!-- Box 4: Concerns box -->
                <div class="text-area-box large">
                    <div class="box-header-title">I have the following concerns about returning to work:</div>
                    <div class="dynamic-blue-text">${rtw.concernsComment || ''}</div>
                </div>

                <!-- Line: Contact with employer -->
                <div style="margin: 8px 0;">
                    I was most recently in contact with: ${renderUnderline(rtw.employerContact, '(Name of employer contact)', '210px')} on ${renderUnderline(rtw.employerContactDate, 'Date', '170px')}
                </div>

                <div class="section-title">Recovery</div>

                <!-- Recovery Select Box -->
                <div class="bordered-box">
                    <div class="box-label">Select one:</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        ${renderCheckbox(rec.selectedOption === 'not_fully_recovered', 'I have not fully recovered from my workplace injury.')}
                        ${renderCheckbox(rec.selectedOption === 'fully_recovered', 'I have fully recovered from my workplace injury.')}
                    </div>
                </div>

                <!-- Recovery Comments Box -->
                <div class="text-area-box large">
                    <div class="box-header-title">I have provided the following comments about my recovery:</div>
                    <div class="dynamic-blue-text">${rec.recoveryComments || ''}</div>
                </div>
            </div>
            ${renderFooter(data.appId, data.submittedDate, 1, 3)}
        </div>
    `;

    // PAGE 2
    const painScaleRows = `
        <div class="pain-scale-numbers">
            <div class="pain-scale-row">
                ${[1,2,3,4,5].map(num => `
                    <div class="pain-scale-item">
                        <div class="custom-checkbox ${ht.painScale === num ? 'checked' : ''}"></div>
                        <span>${num}</span>
                    </div>
                `).join('')}
            </div>
            <div class="pain-scale-row">
                ${[6,7,8,9,10].map(num => `
                    <div class="pain-scale-item">
                        <div class="custom-checkbox ${ht.painScale === num ? 'checked' : ''}"></div>
                        <span>${num}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    const page2Html = `
        <div class="page">
            <div class="page-content">
                <div class="pain-scale-container">
                    <div class="pain-scale-text">
                        I rate my current pain/discomfort on a scale of 1-10, where 1 is no pain and 10 is severe pain out of 10.
                    </div>
                    ${painScaleRows}
                </div>

                <!-- Treatment Option Box -->
                <div class="bordered-box">
                    <div class="box-label">Select one:</div>
                    <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 16px;">
                        ${renderCheckbox(ht.treatmentStatus === 'not_continuing', 'I am not continuing to receive medical treatment for my workplace injury.')}
                        <div class="checkbox-option" style="align-items: center;">
                            <div class="custom-checkbox ${ht.treatmentStatus === 'continuing' ? 'checked' : ''}"></div>
                            <span>I am continuing to receive medical treatment for my workplace injury from: ${renderUnderline(ht.providerType, '(Medical Provider Type)', '210px')}</span>
                        </div>
                    </div>
                </div>

                <!-- Last treatment line -->
                <div style="margin: 6px 0;">
                    My last medical treatment was ${renderUnderline(ht.lastTreatmentDate, 'Date', '180px')} from ${renderUnderline(ht.lastTreatmentProvider, '(Medical Provider Name)', '200px')}
                </div>

                <!-- Next treatment line -->
                <div style="margin: 6px 0;">
                    My next medical treatment is ${renderUnderline(ht.nextTreatmentDate, 'Date', '180px')} from ${renderUnderline(ht.nextTreatmentProvider, '(Medical Provider Name)', '200px')}
                </div>

                <!-- Chiro / Physio frequency line -->
                <div style="margin: 8px 0;">
                    I am attending a Chiropractor or Physiotherapist ${renderUnderline(ht.chiroPhysioFrequency, '(Frequency)', '280px')}
                </div>

                <!-- Medication Option Box -->
                <div class="bordered-box">
                    <div class="box-label">Select one:</div>
                    <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 16px;">
                        ${renderCheckbox(ht.medicationStatus === 'not_taking', 'I am not taking medication for my workplace injury.')}
                        <div class="checkbox-option" style="align-items: center;">
                            <div class="custom-checkbox ${ht.medicationStatus === 'taking' ? 'checked' : ''}"></div>
                            <span>I am taking medication for my workplace injury: ${renderUnderline(ht.medicationName, '(Name of prescribed medication)', '210px')}</span>
                        </div>
                    </div>
                </div>

                <!-- Home Exercises Option Box -->
                <div class="bordered-box">
                    <div class="box-label">Select one:</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        ${renderCheckbox(ht.exercisesStatus === 'not_doing', 'I am not doing home exercises for my workplace injury.')}
                        ${renderCheckbox(ht.exercisesStatus === 'doing', 'I am doing home exercises for my workplace injury.')}
                    </div>
                </div>

                <!-- List Exercises Box -->
                <div class="text-area-box large">
                    <div class="box-header-title">List the exercises you are doing:</div>
                    <div class="dynamic-blue-text">${ht.exercisesList || ''}</div>
                </div>

                <div class="section-title">Other Information</div>

                <!-- Additional Info Box -->
                <div class="bordered-box">
                    <div class="box-label">I would like to provide the following additional information about my claim/injury:</div>
                    <div class="dynamic-blue-text" style="min-height: 24px;">${oi.additionalInfo || ''}</div>
                </div>
            </div>
            ${renderFooter(data.appId, data.submittedDate, 2, 3)}
        </div>
    `;

    // PAGE 3
    const page3Html = `
        <div class="page">
            <div class="page-content">
                <div class="legal-declaration" style="margin-top: 20px;">
                    <div class="custom-checkbox ${cert.certifiedTrue ? 'checked' : ''}"></div>
                    <div>
                        I certify that the information given on this form is true, correct and complete to the best of my knowledge. I agree to notify the Workers Compensation Board of Manitoba (WCB) immediately once I return to any form of work and/or employment. I understand that it is an offence to knowingly make a false statement to the WCB. I also understand that it is an offence to withhold information from WCB which affects my entitlement to compensation (e.g., full or partial recovery from injury, ability to return to work, sources of additional income, etc.). I understand that refusing to co-operate with, or follow my treatment, may result in the WCB reducing or suspending my benefits.
                    </div>
                </div>

                <div class="legal-declaration" style="margin-top: 24px;">
                    <div class="custom-checkbox ${cert.privacyAcknowledged ? 'checked' : ''}"></div>
                    <div>
                        I understand that the <a class="privacy-link">Privacy Notice</a> applies to the personal information collected in this document.
                    </div>
                </div>
            </div>
            ${renderFooter(data.appId, data.submittedDate, 3, 3)}
        </div>
    `;

    return page1Html + page2Html + page3Html;
}

/* ----------------------------------------------------
   EXERCISE 2: MEDICAL & TRAVEL EXPENSE REQUEST (2 PAGES)
---------------------------------------------------- */
function renderExpenseRequest(data) {
    const rx = data.prescriptionDrugs || [];
    const otc = data.otcDrugs || [];
    const supplies = data.medicalSupplies || [];
    const parking = data.parking || [];
    const mileage = data.mileage || [];
    const busTaxi = data.busOrTaxi || [];

    // PAGE 1
    const page1Html = `
        <div class="page">
            <div class="page-content">
                ${renderHeader("Medical & Travel Expense Request", data.claimNo)}

                <div class="worker-intro-line" style="margin-top: 8px; margin-bottom: 12px;">
                    <span class="dynamic-blue-text">${data.workerName || ''}</span> requested reimbursement for the following medical and/or travel expenses:
                </div>

                <!-- Section 1: Prescription Drugs -->
                <div class="section-title">Prescription Drugs</div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 23%;">Drug Name</th>
                            <th style="width: 18%;">Prescription Date</th>
                            <th style="width: 18%;">Date Purchased</th>
                            <th style="width: 26%;">Healthcare Provider Name</th>
                            <th style="width: 15%;">Paid Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rx.map(item => `
                            <tr>
                                <td>${item.drugName || ''}</td>
                                <td>${item.prescriptionDate || ''}</td>
                                <td>${item.datePurchased || ''}</td>
                                <td>${item.providerName || ''}</td>
                                <td>${item.paidAmount || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <!-- Section 2: Over-the-Counter Drugs -->
                <div class="section-title">Over-the-Counter Drugs</div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 23%;">Drug Name</th>
                            <th style="width: 18%;">Date Purchased</th>
                            <th style="width: 14%;">Paid Amount</th>
                            <th style="width: 23%;">Seller's Name</th>
                            <th style="width: 22%;">Reason for Purchasing</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${otc.map(item => `
                            <tr>
                                <td>${item.drugName || ''}</td>
                                <td>${item.datePurchased || ''}</td>
                                <td>${item.paidAmount || ''}</td>
                                <td>${item.sellerName || ''}</td>
                                <td>${item.reason || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <!-- Section 3: Bandages, Braces or Other Medical Supplies -->
                <div class="section-title">Bandages, Braces or Other Medical Supplies</div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 21%;">Item Purchased</th>
                            <th style="width: 16%;">Date Purchased</th>
                            <th style="width: 15%;">Was this Prescribed?</th>
                            <th style="width: 22%;">Healthcare Provider Name</th>
                            <th style="width: 12%;">Paid Amount</th>
                            <th style="width: 14%;">Seller's Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${supplies.map(item => `
                            <tr>
                                <td>${item.itemPurchased || ''}</td>
                                <td>${item.datePurchased || ''}</td>
                                <td>${item.prescribed || ''}</td>
                                <td>${item.providerName || ''}</td>
                                <td>${item.paidAmount || ''}</td>
                                <td>${item.sellerName || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <!-- Section 4: Parking for Medical Appointments -->
                <div class="section-title">Parking for Medical Appointments</div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 38%;">Address of Healthcare Provider/Medical Facility</th>
                            <th style="width: 17%;">Date</th>
                            <th style="width: 15%;">Paid Amount</th>
                            <th style="width: 15%;">Meter Used?</th>
                            <th style="width: 15%;">Meter Number</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${parking.map(item => `
                            <tr>
                                <td>${item.facilityAddress || ''}</td>
                                <td>${item.date || ''}</td>
                                <td>${item.paidAmount || ''}</td>
                                <td>${item.meterUsed || ''}</td>
                                <td>${item.meterNumber || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <!-- Section 5: Mileage to Medical Appointments -->
                <div class="section-title">Mileage to Medical Appointments</div>
                <div class="table-notice-text">
                    The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.
                </div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 16%;">Appointment Date</th>
                            <th style="width: 33%;">Address of Healthcare Provider/Medical Facility</th>
                            <th style="width: 33%;">Address of Workplace</th>
                            <th style="width: 18%;">Number of km (Round Trip)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${mileage.map(item => `
                            <tr>
                                <td>${item.appointmentDate || ''}</td>
                                <td>${item.facilityAddress || ''}</td>
                                <td>${item.workplaceAddress || ''}</td>
                                <td>${item.roundTripKm || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ${renderFooter(data.appId, data.submittedDate, 1, 2)}
        </div>
    `;

    // PAGE 2
    const page2Html = `
        <div class="page">
            <div class="page-content">
                <div class="section-title">Bus or Taxi Fare for Medical Appointments*</div>
                <div class="table-notice-text" style="margin-bottom: 8px;">
                    *Note: Pre-approval is required from your WCB representative to claim taxi fare(s).
                </div>
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th style="width: 15%;">Appointment Date</th>
                            <th style="width: 30%;">Address of Starting Point</th>
                            <th style="width: 33%;">Address of Healthcare Provider/Medical Facility</th>
                            <th style="width: 11%;">Bus or Taxi (indicate one)</th>
                            <th style="width: 11%;">Total Fare Paid</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${busTaxi.map(item => `
                            <tr>
                                <td>${item.appointmentDate || ''}</td>
                                <td>${item.startingPointAddress || ''}</td>
                                <td>${item.facilityAddress || ''}</td>
                                <td>${item.busOrTaxi || ''}</td>
                                <td>${item.totalFarePaid || ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="legal-declaration" style="margin-top: 30px;">
                    <div class="custom-checkbox ${data.privacyAcknowledged ? 'checked' : ''}"></div>
                    <div>
                        I understand that the <a class="privacy-link">Privacy Notice</a> applies to the personal information collected in this document.
                    </div>
                </div>
            </div>
            ${renderFooter(data.appId, data.submittedDate, 2, 2)}
        </div>
    `;

    return page1Html + page2Html;
}
