import React, { useState } from "react";
import TextField from "@mui/material/TextField";

const ContactForm = () => {
  const [name, setName] = useState("");

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg w-full max-w-sm">
      <form>
        <TextField
          label="Your Name"
          variant="outlined"
          fullWidth
          value={name}
          onChange={handleNameChange}
          margin="normal"
        />
      </form>
    </div>
  );
};

export default ContactForm;
