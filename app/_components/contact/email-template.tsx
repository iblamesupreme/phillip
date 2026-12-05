import * as React from "react";

export interface EmailTemplateProps {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const EmailTemplate: React.FC<EmailTemplateProps> = ({
  name,
  email,
  phone,
  message,
}) => {
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        backgroundColor: "#f3f4f6",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <table
        role="presentation"
        width="100%"
        cellSpacing={0}
        cellPadding={0}
        border={0}
        style={{
          backgroundColor: "#2B7FFF",
        }}
      >
        <tbody>
          <tr>
            <td align="center" style={{ padding: "80px 12px" }}>
              <table
                role="presentation"
                width="600"
                cellSpacing={0}
                cellPadding={0}
                border={0}
                style={{
                  maxWidth: "600px",
                  width: "100%",
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                }}
              >
                <tbody>
                  <tr>
                    <td style={{ padding: "40px 30px" }}>
                      <h1
                        style={{
                          margin: "0 0 8px 0",
                          color: "#111827",
                          fontSize: "22px",
                        }}
                      >
                        <span
                          role="img"
                          aria-label="Partytröte"
                          style={{
                            fontFamily:
                              "'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif",
                          }}
                        >
                          🎉
                        </span>{" "}
                        Neue Anfrage
                      </h1>
                      <p
                        style={{
                          margin: "0 0 24px 0",
                          color: "#6b7280",
                          fontSize: "15px",
                          lineHeight: "1.5",
                        }}
                      >
                        Eine neue Nachricht ist eingegangen.
                      </p>

                      <table
                        role="presentation"
                        width="100%"
                        cellSpacing={0}
                        cellPadding={0}
                        border={0}
                        style={{ marginBottom: "24px" }}
                      >
                        <tbody>
                          <tr>
                            <td
                              style={{
                                width: "145px",
                                padding: "10px 0",
                                borderBottom: "1px solid #e5e7eb",
                                color: "#4b5563",
                                fontSize: "14px",
                                verticalAlign: "top",
                              }}
                            >
                              <strong>Name</strong>
                            </td>
                            <td
                              style={{
                                padding: "10px 0",
                                borderBottom: "1px solid #e5e7eb",
                                color: "#111827",
                                fontSize: "15px",
                                verticalAlign: "top",
                              }}
                            >
                              {name}
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                width: "145px",
                                padding: "10px 0",
                                borderBottom: "1px solid #e5e7eb",
                                color: "#4b5563",
                                fontSize: "14px",
                                verticalAlign: "top",
                              }}
                            >
                              <strong>E-Mail-Adresse</strong>
                            </td>
                            <td
                              style={{
                                padding: "10px 0",
                                borderBottom: "1px solid #e5e7eb",
                                fontSize: "15px",
                                verticalAlign: "top",
                              }}
                            >
                              <a
                                href={`mailto:${email}`}
                                style={{
                                  color: "#2563eb",
                                  textDecoration: "none",
                                }}
                              >
                                {email}
                              </a>
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                width: "145px",
                                padding: "10px 0",
                                color: "#4b5563",
                                fontSize: "14px",
                                verticalAlign: "top",
                              }}
                            >
                              <strong>Telefon</strong>
                            </td>
                            <td
                              style={{
                                padding: "10px 0",
                                fontSize: "15px",
                                verticalAlign: "top",
                              }}
                            >
                              <a
                                href={`tel:${phone}`}
                                style={{
                                  color: "#2563eb",
                                  textDecoration: "none",
                                }}
                              >
                                {phone}
                              </a>
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      <p
                        style={{
                          margin: "0 0 8px 0",
                          color: "#111827",
                          fontSize: "15px",
                          fontWeight: "bold",
                        }}
                      >
                        Nachricht
                      </p>
                      <div
                        style={{
                          padding: "14px",
                          border: "1px solid #e5e7eb",
                          borderRadius: "4px",
                          backgroundColor: "#f9fafb",
                          color: "#374151",
                          fontSize: "15px",
                          lineHeight: "1.5",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {message}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default EmailTemplate;
