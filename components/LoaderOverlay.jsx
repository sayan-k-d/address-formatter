import React from "react";
import { Spinner } from "react-bootstrap";

const LoaderOverlay = ({ styles, isSubmitted }) => {
  return (
    <div
      className={`w-100 min-vh-100 h-100 position-absolute z-3 ${
        isSubmitted ? "d-flex" : "d-none"
      } justify-content-center align-items-center ${styles.loaderOverlay}`}
    >
      <Spinner animation="grow" variant="light" />
    </div>
  );
};

export default LoaderOverlay;
