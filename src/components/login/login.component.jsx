import { useState } from 'react';
import { createUserDoc, signInWithGooglePopup } from '../../utils/firebase/firebase.utlis';
import CustomButton from '../button/button.component';
import './login.style.scss';

const initFormFields = {
    email: '',
    password: ''
}

const LoginForm = () => {
    const [formFields, setFormFields] = useState(initFormFields);
    const { email, password } = formFields;

    const handleChange = (event) => {
        event.preventDefault();
        console.log(`Form change`);
        const {name, value} = event.target;
        
        setFormFields({
            ...formFields,
            [name]: value
        });
    }

    const submitForm = async (ev) => {
        ev.preventDefault();
        if (email.trim() !== "" && password.trim() !== "") {
                try {
                    console.log(formFields);
                    alert('User Sign Up completed successfully');
                    resetForm();
                } catch(err) {
                    alert(err.message)
                }
        } else {
            alert("Submit all fields");
            return;
        }
    }

    const resetForm = () => {
        setFormFields(initFormFields);
    }

    const logGoogleUser = async () => {
        const resp = await signInWithGooglePopup();
        // console.log(`Google Sign In resp: ${JSON.stringify(resp)}`);

        createUserDoc(resp.user);
    }

    return (
        <div className="login-container">
            <h1>Login Now</h1>
            <form id="login-form" onSubmit={submitForm}>
                <div className="form-group">
                    <input id="emailid" name="email" className="form-control" type={"email"} placeholder="Enter Email Id" onChange={handleChange} value={email} autoComplete="none" required />
                </div>
                <div className="form-group">
                    <input id="password" name="password" className="form-control" type={"password"} placeholder="Enter Password" onChange={handleChange} value={password} autoComplete="none" required />
                </div>
                <CustomButton type={"submit"} label="Sign In" classType={"default"} className="btn login"></CustomButton>
                <button className='btn google-signin' onClick={logGoogleUser}>Google Sign In</button>
            </form>
        </div>
    )
}

export default LoginForm