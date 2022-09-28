import { useState } from 'react';
import { createEmailAuthUser } from '../../utils/firebase/firebase.utlis';
import './sign-up.style.scss';

const initFormFields = {
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
}

const SignUp = () => {
    const [formFields, setFormFields] = useState(initFormFields);
    const { displayName, email, password, confirmPassword } = formFields;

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
        if (displayName.trim() !== "" && email.trim() !== "" && password.trim() !== "") {
            if (password !== confirmPassword) {
                alert("Password does not match");
                return;
            } else {
                try {
                    console.log(formFields);
                    const fbAuthUser = await createEmailAuthUser(formFields);
                    console.log(fbAuthUser);
                } catch(err) {
                    alert(err.message)
                }
            }
        } else {
            alert("Submit all fields");
            return;
        }
    }

    return (
        <div>
            <h1>Sign Up Now</h1>
            <form id="signup-form" onSubmit={submitForm}>
                <input id="fullname" name="displayName" className="form-control" type={"text"} placeholder="Enter Full Name"
                    onChange={handleChange} value={displayName} required />
                <input id="emailid" name="email" className="form-control" type={"email"} placeholder="Enter Email Id" onChange={handleChange} value={email} autoComplete="none" required />
                <input id="password" name="password" className="form-control" type={"password"} placeholder="Enter Password" onChange={handleChange} value={password} autoComplete="none" required />
                <input id="con-password" name="confirmPassword" className="form-control" type={"password"} placeholder="Confirm Password" 
                    onChange={handleChange} value={confirmPassword} required />

                <button className="btn" type={"submit"}>Sign Up</button>
            </form>
        </div>
    )
}

export default SignUp;