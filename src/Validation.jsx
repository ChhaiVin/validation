import React, { use, useState } from 'react'

const Validation = () => {

    const [formData, setFormData] = useState({ email: '', password: '', })

    const [errors, setErrors] = useState({});
    const validation = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
            return newErrors;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData, [name]: value

        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validation();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setErrors({});
            console.log('Form Data', formData);

        }
    };
    return (
        <form action="">
            <div>
                <label htmlFor="" >Email:</label>
                <input type="email" name='email' value={formData.email} onChange={handleChange} />
                {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
            </div>
            <div>
                <label htmlFor="">Password:</label>
                <input type="password" name='password' value={formData.password} onChange={handleChange} />
                {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
            </div>
            <div>
                <button type='submit' onClick={handleSubmit}>Submit</button>
            </div>
        </form>

    );
}

export default Validation;
