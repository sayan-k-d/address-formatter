import React from "react";

const AddressJson = ({ jsonData, styles }) => {
  function toStructuredLabel(str) {
    return str
      .replace(/_/g, " ") // Replace underscores with spaces
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  }
  const renderValue = (value) => {
    if (typeof value === "object" && value !== null) {
      return (
        <>
          <span style={{ marginLeft: "20px", color: "maroon" }}>{"{"}</span>
          <div style={{ marginLeft: "20px" }}>
            {Object.entries(value).map(([key, val]) => (
              <div
                key={key}
                style={{ marginBottom: "10px", marginTop: "10px" }}
              >
                <span style={{ color: "blue" }}>{key}: </span>
                {typeof val === "object" && val !== null ? (
                  renderValue(val)
                ) : (
                  <span style={{ color: "maroon" }}>{String(val)}</span>
                )}
              </div>
            ))}
          </div>
          <span style={{ color: "maroon" }}>{"}"}</span>
        </>
      );
    }
    return <span style={{ color: "maroon" }}>{String(value)}</span>;
  };

  return (
    <div className="d-flex flex-column gap-2 h-100 w-100 justify-content-center align-items-center p-4">
      <div className={`${styles.dataContainer}`}>
        <h2 className="mb-4 text-center" style={{ fontSize: "1.3rem" }}>
          Extracted Data
        </h2>
        {jsonData ? (
          <div style={{ fontFamily: "monospace", padding: "20px" }}>
            {Object.entries(jsonData).map(([key, value]) => (
              <div key={key} style={{ marginBottom: "10px" }}>
                <span style={{ color: "blue" }}>
                  {toStructuredLabel(key)}:{" "}
                </span>
                {renderValue(value)}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="text-center">
              Submit your Address to see Formatted data
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressJson;
