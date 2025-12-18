export const sendEmail = async (to, subject, text) => {
  return new Promise((resolve) => {
    console.log(`📧 Email sent to ${to}: ${subject}`);
    setTimeout(resolve, 500);
  });
};
