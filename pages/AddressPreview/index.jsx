import AddressJson from "@/components/AddressJson";
import LoaderOverlay from "@/components/LoaderOverlay";
import useFormat from "@/hooks/useFormat";
import React from "react";
import { Button, Card, Form, Spinner } from "react-bootstrap";

const index = ({ styles }) => {
  const {
    addressInputRef,
    handleSubmitClick,
    handleResetClick,
    isDisabled,
    isSubmitted,
    jsonData,
  } = useFormat();

  return (
    <div className={styles.addressLayout}>
      <LoaderOverlay isSubmitted={isSubmitted} styles={styles} />
      <div className={`${styles.addressInput} p-4`}>
        <Card className="w-100">
          <Card.Header>Address Formatter</Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmitClick} method="POST">
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <i class="bx  bx-location-alt-2 fs-4 m-0"></i>
                  <Form.Label className="fw-bold fs-4 m-0">Address</Form.Label>
                </div>
                <Form.Control
                  as="textarea"
                  ref={addressInputRef}
                  rows={3}
                  placeholder="Enter Permanent Address.."
                  disabled={isDisabled}
                  required
                />
              </Form.Group>

              <Button
                className="me-2"
                variant="primary"
                type="submit"
                disabled={isDisabled ? true : false}
              >
                Submit
              </Button>
              <Button
                variant="outline-dark"
                type="button"
                onClick={handleResetClick}
              >
                Reset
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </div>
      <AddressJson jsonData={jsonData} styles={styles} />
    </div>
  );
};

export default index;
