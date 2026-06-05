import React, { useReducer } from "react";
import "./App.css";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  dob: "",
  address: "",
  city: "",
  country: "",
  errors: {},
};

function validate(field, value, state) {
  switch (field) {
    case "firstName":
    case "lastName":
    case "address":
    case "city":
    case "country":
      if (!value.trim()) return "This field is required";
      if (value.length < 3) return "Minimum 3 characters required";
      return "";

    case "email":
      if (!value) return "Email is required";
      if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email format";
      return "";

    case "phone":
      if (!value) return "Phone number is required";
      if (!/^[0-9]{10}$/.test(value)) return "Must be 10 digits";
      return "";

    case "password":
      if (!value) return "Password is required";
      if (value.length < 6) return "Minimum 6 characters required";
      return "";

    case "confirmPassword":
      if (value !== state.password) return "Passwords do not match";
      return "";

    case "dob":
      if (!value) return "Date of birth is required";
      return "";

    default:
      return "";
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "CHANGE_INPUT": {
      const { name, value } = action.payload;

      const error = validate(name, value, state);

      return {
        ...state,
        [name]: value,
        errors: {
          ...state.errors,
          [name]: error,
        },
      };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: "CHANGE_INPUT",
      payload: { name: e.target.name, value: e.target.value },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasErrors = Object.values(state.errors).some((err) => err);

    if (hasErrors) {
      alert("Fix errors before submitting");
      return;
    }

    alert("Form submitted successfully ✅");
    console.log(state);

    dispatch({ type: "RESET" });
  };

  return (
    <div className="container">
      <h2>useReducer Form</h2>

      <form onSubmit={handleSubmit}>
        <div className="grid">

          <input name="firstName" placeholder="First Name" value={state.firstName} onChange={handleChange} />
          <p className="error">{state.errors.firstName}</p>

          <input name="lastName" placeholder="Last Name" value={state.lastName} onChange={handleChange} />
          <p className="error">{state.errors.lastName}</p>

          <input name="email" placeholder="Email" value={state.email} onChange={handleChange} />
          <p className="error">{state.errors.email}</p>

          <input name="phone" placeholder="Phone Number" value={state.phone} onChange={handleChange} />
          <p className="error">{state.errors.phone}</p>

          <input type="password" name="password" placeholder="Password" value={state.password} onChange={handleChange} />
          <p className="error">{state.errors.password}</p>

          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={state.confirmPassword} onChange={handleChange} />
          <p className="error">{state.errors.confirmPassword}</p>

          <input type="date" name="dob" value={state.dob} onChange={handleChange} />
          <p className="error">{state.errors.dob}</p>

          <input name="address" placeholder="Address" value={state.address} onChange={handleChange} />
          <p className="error">{state.errors.address}</p>

          <input name="city" placeholder="City" value={state.city} onChange={handleChange} />
          <p className="error">{state.errors.city}</p>

          <input name="country" placeholder="Country" value={state.country} onChange={handleChange} />
          <p className="error">{state.errors.country}</p>

        </div>

        <div className="buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={() => dispatch({ type: "RESET" })}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}