/*
  What this controls: the Team page (departments and members).
  Edit this when: you add, remove or rename a team member or department.
  To add a member: copy one line, change the name/role/department.
  To add a photo: put the image in /assets/team/ and set photo: "assets/team/your-file.jpg". Without a photo, initials are shown.
  The "department" must match one of the names in teamDepartments exactly.
*/

export const teamDepartments = ["Science wing", "Business wing", "Media", "Logistics"];

export const teamMembers = [
  { name: "Team Member", role: "Science Wing Head", department: "Science wing", photo: "", link: "" },
  { name: "Team Member", role: "Science Wing Deputy Head", department: "Science wing", photo: "", link: "" },
  { name: "Team Member", role: "Challenge Coordinator", department: "Science wing", photo: "", link: "" },

  { name: "Team Member", role: "Business Wing Head", department: "Business wing", photo: "", link: "" },
  { name: "Team Member", role: "Business Wing Deputy Head", department: "Business wing", photo: "", link: "" },
  { name: "Team Member", role: "Case & Pitch Coordinator", department: "Business wing", photo: "", link: "" },

  { name: "Team Member", role: "Media Head", department: "Media", photo: "", link: "" },
  { name: "Team Member", role: "Graphic Designer", department: "Media", photo: "", link: "" },
  { name: "Team Member", role: "Photographer", department: "Media", photo: "", link: "" },

  { name: "Team Member", role: "Logistics Head", department: "Logistics", photo: "", link: "" },
  { name: "Team Member", role: "Venue Coordinator", department: "Logistics", photo: "", link: "" },
  { name: "Team Member", role: "Registration Desk Lead", department: "Logistics", photo: "", link: "" },
];