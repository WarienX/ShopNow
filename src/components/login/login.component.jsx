import { useContext, useState } from 'react';
import { UserContext } from '../../contexts/user.context';
import { createUserDoc, signInUserWithEmailPassword, signInWithGooglePopup } from '../../utils/firebase/firebase.utlis';
import CustomButton from '../button/button.component';
import './login.style.scss';

const initFormFields = {
    email: '',
    password: ''
}

const LoginForm = () => {
    const [formFields, setFormFields] = useState(initFormFields);
    const { email, password } = formFields;

    const { setCurrentUser } = useContext(UserContext);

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
                    const resp = await signInUserWithEmailPassword({email, password});
                    console.log(resp);
                    setCurrentUser(resp.user);
                    alert('User Login completed successfully');
                    resetForm();
                } catch(err) {
                    switch(err.code) {
                        case 'auth/missing-email':
                            alert('Email param missing');
                            break
                        case 'auth/wrong-password':
                            alert('Incorrect Password');
                            break
                        case 'auth/user-not-found':
                            alert('User not found');
                            break
                        default:
                            alert(err.message)
                    }
                }
        } else {
            alert("Submit all fields");
            return;
        }
    }

    const resetForm = () => {
        setFormFields(initFormFields);
    }

    const signInWithGoogle = async () => {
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
                <div className="buttons-container">
                    <CustomButton type={"submit"} label="Sign In" classType={"default"} className="btn login"></CustomButton>
                    <button type={"button"} className='btn google-signin' onClick={signInWithGoogle}>Google Sign In</button>
                </div>
            </form>
        </div>
    )
}

export default LoginForm