import React, { useRef, useState } from "react";
import axios from "axios";
const useFormat = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [jsonData, setJsonData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const addressInputRef = useRef(null);

  const handleResetClick = () => {
    setIsDisabled(false);
    setIsSubmitted(false);
    setJsonData(null);
    addressInputRef.current.value = null;
  };

  const handleSubmitClick = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitted(true);
      const rawAddress = addressInputRef?.current?.value;
      if (rawAddress) {
        const response = await axios.post(
          "https://openaiservices-dfamawfaeacmhhax.canadacentral-01.azurewebsites.net/parse-address",
          {
            address: rawAddress,
          }
        );
        setJsonData(response.data);
        if (response.data) {
          setIsSubmitted(false);
          setIsDisabled(true);
        }
      } else {
      }
    } catch (error) {
      setIsDisabled(false);
    }
  };
  return {
    handleSubmitClick,
    handleResetClick,
    addressInputRef,
    isDisabled,
    jsonData,
    isSubmitted,
  };
};

export default useFormat;
