import React, { useRef } from "react";
import { Download, Printer, ShieldCheck } from "lucide-react";
import html2pdf from "html2pdf.js";

const MtcPreview = ({ formData }) => {
  const certificateRef = useRef();

  const handleExportPdf = () => {
    const element = certificateRef.current;
    const opt = {
      margin: 0,
      filename: `ORF_MTC_${formData.certNo ? formData.certNo.replace(/[\/\\]/g, '_') : 'Certificate'}.pdf`,
      image: { type: 'jpeg', quality: 1.0 },
      html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).toPdf().get('pdf').then((pdf) => {
      const totalPages = pdf.internal.getNumberOfPages();
      if (totalPages > 1) {
        pdf.deletePage(2);
      }
    }).save();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="preview-container">
      <div className="preview-toolbar glass-panel no-print">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--accent-green)",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          <ShieldCheck size={18} /> Official MTC Certificate Preview (ORF
          Standard)
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn btn-secondary" onClick={handlePrint}>
            <Printer size={16} /> Print
          </button>
          <button className="btn btn-gold" onClick={handleExportPdf}>
            <Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      <div
        className="mtc-paper"
        id="mtc-certificate-document"
        ref={certificateRef}
      >
        <table className="mtc-header-table">
          <tbody>
            <tr>
              <td style={{ width: "65%", verticalAlign: "middle" }}>
                <div className="mtc-company-logo">OCEAN RUBBER FACTORY LLC</div>
                <div className="mtc-company-sub">
                  OILFIELD SUPPLIES & SERVICES
                </div>
                <div
                  style={{
                    fontSize: "9px",
                    color: "#1d4ed8",
                    fontWeight: "bold",
                    marginTop: "2px",
                  }}
                >
                  A MEMBER OF AL SULAIMANI HOLDING COMPANY
                </div>
              </td>
              <td
                style={{
                  width: "35%",
                  textAlign: "right",
                  verticalAlign: "middle",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    border: "2px solid #ea580c",
                    borderRadius: "50%",
                    width: "80px",
                    height: "80px",
                    textAlign: "center",
                    padding: "12px 4px",
                    color: "#ea580c",
                    fontWeight: "bold",
                    fontSize: "11px",
                    lineHeight: "1.2",
                  }}
                >
                  ORF
                  <br />
                  <span style={{ fontSize: "8px" }}>EST. 1987</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mtc-doc-title">
          MATERIAL TEST CERTIFICATE
          <div
            style={{
              fontSize: "11px",
              color: "#1e3a8a",
              fontWeight: "bold",
              letterSpacing: "0.5px",
            }}
          >
            (BS EN 10204 3.1)
          </div>
        </div>

        <table className="mtc-details-grid">
          <tbody>
            <tr>
              <td className="lbl">Test Certificate Nr. & Date:</td>
              <td
                className="val"
                style={{ fontWeight: "bold", color: "#1e3a8a" }}
              >
                {formData.certNo || "TC-D-074-26"}, dt:{" "}
                {formData.certDate || "11.05.2026"}
              </td>
              <td className="lbl">Ref. Nr.:</td>
              <td className="val" style={{ fontWeight: "600" }}>
                {formData.refNo || "2304-26"}
              </td>
            </tr>
            <tr>
              <td className="lbl">Customer:</td>
              <td
                className="val"
                colSpan="3"
                style={{ whiteSpace: "pre-line" }}
              >
                {formData.customerName ||
                  "M/s ALI & SONS OIL-FIELD SUPPLIES & SERVICES COMPANY OWNED BY ALI & SONS HOLDING COMPANY PO.BOX: 915, ABU DHABI, UNITED ARAB EMIRATES."}
              </td>
            </tr>
            <tr>
              <td className="lbl">PO Ref. & Date:</td>
              <td className="val">
                {formData.poRefDate || "441266000726 dated 27.04.2026"}
              </td>
              <td className="lbl">Item:</td>
              <td className="val" style={{ fontWeight: "bold" }}>
                {formData.itemName || "Stripper Rubber"}
              </td>
            </tr>
            <tr>
              <td className="lbl">Size & Qty.:</td>
              <td className="val">
                {formData.sizeQty || "OD350mm×265mmHtx ID 80 - 04 Pcs"}
              </td>
              <td className="lbl">Identification Number:</td>
              <td className="val">
                {formData.identNumber || "104815 : 1 to 4"}
              </td>
            </tr>
            <tr>
              <td className="lbl">Specification:</td>
              <td
                className="val"
                style={{ fontFamily: "monospace", fontWeight: "bold" }}
              >
                {formData.specification || "ASTM D 2000 M5AA 710 A13 B33 G21"}
              </td>
              <td className="lbl">Temperature Capability:</td>
              <td className="val">
                {formData.tempCapability || "-30°C to +80°C"}
              </td>
            </tr>
            <tr>
              <td className="lbl">ORF's SO Ref. Nr.:</td>
              <td className="val">{formData.soRefNo || "104815"}</td>
              <td className="lbl">DO Nr. & Date:</td>
              <td className="val">
                {formData.doRefDate || "80135287 dt: 07.05.2026"}
              </td>
            </tr>
            <tr>
              <td className="lbl">Rubber Compound Traceability/Quality:</td>
              <td
                className="val"
                colSpan="3"
                style={{
                  fontWeight: "bold",
                  color: "#0369a1",
                  fontSize: "12px",
                }}
              >
                {formData.compoundName || "AI052 FB: 5792"}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mtc-statement">
          This is to certify that the physical properties of the material that
          is used to manufacture
          <strong> "{formData.itemName || "Stripper Rubber"}"</strong> are as
          given below:
        </div>

        <table className="mtc-props-table">
          <thead>
            <tr>
              <th style={{ width: "6%" }}>Nr.</th>
              <th style={{ width: "38%" }}>Description</th>
              <th style={{ width: "18%" }}>Test Method</th>
              <th style={{ width: "10%" }}>Unit</th>
              <th style={{ width: "13%" }}>Spec.</th>
              <th style={{ width: "15%" }}>Observed values</th>
            </tr>
          </thead>
          <tbody>
            {formData.properties && formData.properties.length > 0 ? (
              formData.properties.map((prop, idx) => (
                <tr key={idx}>
                  <td style={{ textAlign: "center", fontWeight: "500" }}>
                    {prop.description && prop.description.match(/^\d+(\.\d+)*/)
                      ? ""
                      : `${idx + 1}.0`}
                  </td>
                  <td
                    style={{
                      fontWeight:
                        prop.description && prop.description.startsWith("  ")
                          ? "normal"
                          : "bold",
                    }}
                  >
                    {prop.description}
                  </td>
                  <td>{prop.testMethod}</td>
                  <td style={{ textAlign: "center" }}>{prop.unit}</td>
                  <td style={{ textAlign: "center" }}>{prop.specification}</td>
                  <td
                    style={{
                      fontWeight: "700",
                      color: "#1e3a8a",
                      textAlign: "center",
                      background: "#eff6ff",
                    }}
                  >
                    {prop.observedValue || "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "16px",
                    color: "#6b7280",
                  }}
                >
                  No property specifications loaded. Select rubber compound
                  grade from dropdown.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="mtc-footer-notes">
          <p style={{ fontWeight: "bold" }}>
            Shelf life: {formData.shelfLife || "As per QF-QC-070; Rev.2"}
          </p>
          <p style={{ marginTop: "4px", fontStyle: "italic" }}>
            This information herein offered is believed to be accurate and
            reliable as of date of printing.
            <br />
            Values are not to be considered as warranty. For additional
            information please contact ORF.
          </p>
        </div>

        <div
          className="mtc-sig-row"
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            marginTop: "20px",
          }}
        >
          <div
            className="sig-person"
            style={{
              textAlign: "center",
              width: "160px",
              position: "relative",
            }}
          >
            <div
              className="sig-script-img"
              style={{ height: "26px", lineHeight: 1, marginBottom: "-6px" }}
            ></div>
            <div
              className="sig-dashed-line"
              style={{
                borderBottom: "1px dashed #000000",
                marginBottom: "4px",
              }}
            ></div>
            <div
              className="sig-role-title"
              style={{ fontSize: "11px", fontWeight: 800, color: "#000000" }}
            >
              QCE
            </div>
          </div>
          <div
            className="sig-person"
            style={{
              textAlign: "center",
              width: "160px",
              position: "relative",
            }}
          >
            <div
              className="stamp-approved-badge"
              style={{
                position: "absolute",
                top: "-24px",
                right: "10px",
                width: "60px",
                height: "60px",
                border: "1.5px solid #dc2626",
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#dc2626",
                fontSize: "6px",
                fontWeight: 800,
                transform: "rotate(-10deg)",
                background: "rgba(255, 255, 255, 0.85)",
                pointerEvents: "none",
              }}
            >
              <span>INSPECTED</span>
              <span>&amp; APPROVED</span>
              <span style={{ fontSize: "8px" }}>1</span>
            </div>
            <div
              className="sig-script-img"
              style={{ height: "26px", lineHeight: 1, marginBottom: "-6px" }}
            ></div>
            <div
              className="sig-dashed-line"
              style={{
                borderBottom: "1px dashed #000000",
                marginBottom: "4px",
              }}
            ></div>
            <div
              className="sig-role-title"
              style={{ fontSize: "11px", fontWeight: 800, color: "#000000" }}
            >
              DGM
            </div>
          </div>
        </div>

        {/* Document Rev Code */}
        <div
          style={{
            fontSize: "7.5px",
            color: "#000000",
            lineHeight: 1.2,
            margin: "12px 0 6px 0",
          }}
        >
          QF-QC-056;
          <br />
          Rev.2;
          <br />
          17.02.2019.
        </div>

        {/* Footer Logos & Address Bar */}
        <div
          style={{
            borderTop: "1px solid #94a3b8",
            paddingTop: "6px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "8.5px",
            color: "#334155",
          }}
        >
          <div>
            159, Industrial Area 15, P.O. Box: 6607
            <br />
            Sharjah, United Arab Emirates
            <br />
            [P] +971 65344110, [F] +971 65344220
            <br />
            info@orf.ae, www.orf.ae
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {/* ISO Certificates Badge */}
            <div
              style={{
                display: "flex",
                gap: "2px",
                border: "1px solid #94a3b8",
                padding: "2px 4px",
                borderRadius: "2px",
                background: "#f8fafc",
                fontSize: "6px",
                fontWeight: "bold",
                textAlign: "center",
                color: "#1e3a8a",
              }}
            >
              <div
                style={{ padding: "0 2px", borderRight: "1px solid #cbd5e1" }}
              >
                ISO 9001:2015
                <br />
                Cert 43100
              </div>
              <div
                style={{ padding: "0 2px", borderRight: "1px solid #cbd5e1" }}
              >
                ISO 14001:2015
                <br />
                Cert 43126
              </div>
              <div style={{ padding: "0 2px" }}>
                ISO 45001:2018
                <br />
                Cert 43127
              </div>
            </div>

            {/* NACE Logo */}
            <div
              style={{
                textAlign: "center",
                fontSize: "7.5px",
                fontWeight: "bold",
                color: "#1e3a8a",
              }}
            >
              Corporate Member of:
              <br />
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 900,
                  color: "#0f172a",
                  letterSpacing: "0.5px",
                }}
              >
                NACE
              </div>
              <div style={{ fontSize: "5px", letterSpacing: "1px" }}>
                INTERNATIONAL
              </div>
            </div>

            {/* Arabic / English ORF Orange Badge */}
            <div
              style={{
                background: "#ea580c",
                color: "#ffffff",
                padding: "4px 10px",
                borderRadius: "3px",
                fontWeight: "bold",
                fontSize: "10px",
                textAlign: "center",
                lineHeight: "1.2",
              }}
            >
              <div>مصنع المحيط للمطاط ذ.م.م</div>
              <div style={{ fontSize: "7.5px", letterSpacing: "0.5px" }}>
                OCEAN RUBBER FACTORY LLC
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MtcPreview;
