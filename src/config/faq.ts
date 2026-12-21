import { clinic } from "./clinic";

export const faqs = [
  { q: "Where is the clinic?", a: `${clinic.name} is on the first floor on High Tension Line Road in Nizampet, Hyderabad, opposite Mithra Hills Arch. The directions link opens the clinic in Google Maps.` },
  { q: "Does sending the form book my appointment?", a: "No. The form tells the clinic when you would like to come in. Someone from the clinic will contact you to agree a time, and your visit is booked only after that conversation." },
  { q: "What if I have severe pain or swelling?", a: `Call ${clinic.phone.display} instead of using the form. If swelling affects your breathing or swallowing, or an injury is bleeding heavily, go to the nearest hospital emergency department.` },
  { q: "What should I bring to a first visit?", a: "Bring a list of any medicines you take, and any recent dental X-rays or reports you have. Share health information with the dentist in person, not through the website." },
  { q: "Which treatments are available?", a: "The guides on this site explain common treatments in general terms. Call the clinic to check whether a particular treatment is offered and whether it suits you." },
];
