import axios from 'axios';



export const submitLeadForm = async (formData) => {
    try {
        const url = '/api/submit-lead';
        console.log('Sending form to Google Sheets:', url);
        
        const response = await axios.post(url, {
            fullName: formData.fullName,
            phone: formData.phone,
            email: formData.email
        });
        return response.data;
    } catch (error) {
        console.error('Form submission error:', error.response?.status, error.message);
        throw error;
    }
}