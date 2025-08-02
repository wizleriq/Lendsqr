const details = [
  {
    "Full Name": "Grace Effiom",
    "Phone Number": "07060780922",
    "Bvn": "07060780922",
    "Gender": "Female",  // Corrected gender to "Female"
    "Marital Status": "Single",
    "Children": "None",
    "Type Of Residence": "Parent's Apartment",
  },
  {
    "Full Name": "Grace Effiom",
    "Phone Number": "07060780922",
    "Bvn": "07060780922",
    "Gender": "Female",  // Corrected gender to "Female"
    "Marital Status": "Single",
    "Children": "None",
    "Type Of Residence": "Parent's Apartment",
  },

];

const detailsString = JSON.stringify('details');

localStorage.setItem("User Details", detailsString);

// Retrieve the JSON string from local storage
const storedDetailsString = localStorage.getItem('userDetails');

// Convert the string back to an array
const storedDetails = JSON.parse(storedDetailsString) || [];

// Now, storedDetails contains the array of details
console.log(storedDetails);