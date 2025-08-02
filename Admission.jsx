import React, { useState } from 'react';
function AdmissionForm() {
  const [form, setForm] = useState({
    std: '',
    eng: false,
    tam: false,
    studentName: '',
    fatherName: '',
    motherName: '',
    address: '',
    dob: '',
    age:'',
    blood:'',
    skill: '',
    lastResult: '',
    lastSchool: '',
    fatherQualification: '',
    fatherOccupation: '',
    motherQualification: '',
    motherOccupation: '',
    monthlyIncome: '',
    email: '',
    transport: '',
    ref: ''
  });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

  const handleSubmit = () => {
    //  e.preventDefault();
    console.log(form);
    alert('Form submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Admission Form - Vibrant School</h1>

      <div className="st">
        <label>STD: </label>
        <input name="std"  />
      </div>
      <div>
        <label><input type="checkbox" name="eng" /> ENG</label>
        <label><input type="checkbox" name="tam"  /> TAM</label>
      </div>

      <div>
        <label> Student's Name: </label>
        <input name="studentName"  />
        <label> Father's Name: </label>
        <input name="fatherName"  />
        <label> Mother's Name: </label>
        <input name="motherName" />
      </div>

   

      <h3>Student's Detail</h3>
      <div>
        <label>Address: </label>
        <input name="address" />
        <label>Date of Birth: </label>
        <input name="dob" type="date"  />
        <label>AGE: </label>
        <input name="age" type="number" />
        <label>Blood Group: </label>
         <input name="blood" type="text" />
        <label>Skill or Talent: </label>
        <input name="skill" />
        <label>Last Result: </label>
        <input name="lastResult"  />
        <label>Last School: </label>
        <input name="lastSchool" />
      </div>

      <h3>Parent's Detail</h3>
      <div>
        <label>Father's Qualification: </label>
        <input name="fatherQualification"  />
        <label>Occupation: </label>
        <input name="fatherOccupation"  />
        <label>Mother's Qualification: </label>
        <input name="motherQualification"  />
        <label>Occupation: </label>
        <input name="motherOccupation"  />
        <label>Monthly Income: </label>
        <input name="monthlyIncome" />
        <label>Email: </label>
        <input type="email" name="email" />
      </div>

      <div>
        <label>Join Transport Facility: </label>
        <label><input type="radio" name="transport"  /> Yes</label>
        <label><input type="radio" name="transport" /> No</label>
      </div>

      <div>
        <label>Reference: </label>
        <input name="ref"  />
      </div>

     

      <button type="submit">Submit</button>
    </form>
  );
}

export default AdmissionForm;
