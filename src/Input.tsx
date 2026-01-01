import { useState } from "react";

export default function Input() {
  const [formState, setFormState] = useState({
    email: "",
    password: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState((formstate) => ({
      ...formstate,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <form>
        <h1>
          input : {formState.email} / {formState.password}
        </h1>
        <input
          type="text"
          name="email"
          value={formState.email}
          onChange={handleFormChange}
        />
        <input
          type="password"
          name="password"
          value={formState.password}
          onChange={handleFormChange}
        />
      </form>
    </>
  );
}
