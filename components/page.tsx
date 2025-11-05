// // c:/Users/SOFT/Desktop/sample/nextjs/my-nextjs-app/app/contact/page.tsx

// import * as React from "react";
// import {
//   Container,
//   Box,
//   Typography,
//   Grid,
//   TextField,
//   Button,
//   Paper,
//   useTheme,
//   styled,
// } from "@mui/material";
// import {
//   LocationOn as LocationOnIcon,
//   Email as EmailIcon,
//   Phone as PhoneIcon,
//   Send as SendIcon,
// } from "@mui/icons-material";

// const AnimatedBox = styled(Box)(({ theme }) => ({
//   opacity: 0,
//   transform: "translateY(20px)",
//   animation: "fadeInUp 0.6s ease-out forwards",
//   "@keyframes fadeInUp": {
//     "0%": {
//       opacity: 0,
//       transform: "translateY(20px)",
//     },
//     "100%": {
//       opacity: 1,
//       transform: "translateY(0)",
//     },
//   },
// }));

// const contactInfo = [
//   {
//     icon: <LocationOnIcon color="primary" sx={{ fontSize: 32 }} />,
//     title: "Our Office",
//     details: "B-1102, Sankalp Iconic Tower, Opp. Vikramnagar, Ahmedabad, Gujarat, India",
//   },
//   {
//     icon: <EmailIcon color="primary" sx={{ fontSize: 32 }} />,
//     title: "Email Us",
//     details: "info@sourcewing.in",
//   },
//   {
//     icon: <PhoneIcon color="primary" sx={{ fontSize: 32 }} />,
//     title: "Call Us",
//     details: "+91 011 4105 4262",
//   },
// ];

// export default function ContactPage() {
//   const theme = useTheme();
//   const [formState, setFormState] = React.useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormState((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Replace with your form submission logic (e.g., API call)
//     alert(`Feedback submitted:\n${JSON.stringify(formState, null, 2)}`);
//     // Reset form after submission
//     setFormState({ name: "", email: "", subject: "", message: "" });
//   };

//   return (
//     <main>
//       <Box
//         component="section"
//         sx={{
//           py: { xs: 6, md: 10 },
//           bgcolor: "background.paper",
//           overflow: "hidden",
//         }}
//       >
//         <Container maxWidth="lg">
//           {/* Header */}
//           <AnimatedBox sx={{ textAlign: "center", mb: 8 }}>
//             <Typography
//               variant="h3"
//               component="h1"
//               sx={{
//                 fontWeight: 800,
//                 background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.dark})`,
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 mb: 2,
//               }}
//             >
//               Get In Touch
//             </Typography>
//             <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "600px", mx: "auto" }}>
//               Have a question or feedback? Fill out the form below and our team will get back to you as soon as possible.
//             </Typography>
//           </AnimatedBox>

//           <Grid container spacing={5}>
//             {/* Contact Form */}
//             <Grid item xs={12} md={7}>
//               <AnimatedBox sx={{ animationDelay: "0.2s" }}>
//                 <Paper
//                   elevation={4}
//                   sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, background: "#fff" }}
//                   component="form"
//                   onSubmit={handleSubmit}
//                 >
//                   <Grid container spacing={3}>
//                     <Grid item xs={12} sm={6}>
//                       <TextField fullWidth required label="Your Name" name="name" value={formState.name} onChange={handleChange} />
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <TextField fullWidth required type="email" label="Your Email" name="email" value={formState.email} onChange={handleChange} />
//                     </Grid>
//                     <Grid item xs={12}>
//                       <TextField fullWidth required label="Subject" name="subject" value={formState.subject} onChange={handleChange} />
//                     </Grid>
//                     <Grid item xs={12}>
//                       <TextField
//                         fullWidth
//                         required
//                         multiline
//                         rows={5}
//                         label="Your Message"
//                         name="message"
//                         value={formState.message}
//                         onChange={handleChange}
//                       />
//                     </Grid>
//                     <Grid item xs={12}>
//                       <Button
//                         type="submit"
//                         variant="contained"
//                         size="large"
//                         fullWidth
//                         endIcon={<SendIcon />}
//                         sx={{ py: 1.5, fontWeight: 600 }}
//                       >
//                         Send Message
//                       </Button>
//                     </Grid>
//                   </Grid>
//                 </Paper>
//               </AnimatedBox>
//             </Grid>

//             {/* Contact Info & Map */}
//             <Grid item xs={12} md={5}>
//               <AnimatedBox sx={{ animationDelay: "0.4s" }}>
//                 <Paper elevation={4} sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, mb: 3, background: "#fff" }}>
//                   <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
//                     Contact Details
//                   </Typography>
//                   {contactInfo.map((item, index) => (
//                     <Box key={index} sx={{ display: "flex", gap: 2, mb: index === contactInfo.length - 1 ? 0 : 2.5 }}>
//                       <Box sx={{ mt: 0.5 }}>{item.icon}</Box>
//                       <Box>
//                         <Typography variant="h6" sx={{ fontWeight: 600, fontSize: "1.1rem" }}>
//                           {item.title}
//                         </Typography>
//                         <Typography color="text.secondary">{item.details}</Typography>
//                       </Box>
//                     </Box>
//                   ))}
//                 </Paper>

//                 <Paper elevation={4} sx={{ borderRadius: 3, overflow: "hidden", height: 280 }}>
//                   <iframe
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.943321479671!2d72.5095918154036!3d23.0259838219294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e852548d5c36b%3A0x43a92c62c3571e06!2sSankalp%20Iconic%20Tower!5e0!3m2!1sen!2sin!4v1633020933303!5m2!1sen!2sin"
//                     width="100%"
//                     height="100%"
//                     style={{ border: 0 }}
//                     allowFullScreen={false}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     title="Office Location"
//                   ></iframe>
//                 </Paper>
//               </AnimatedBox>
//             </Grid>
//           </Grid>
//         </Container>
//       </Box>
//     </main>
//   );
// }