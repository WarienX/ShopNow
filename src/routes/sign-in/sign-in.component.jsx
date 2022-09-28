import LoginForm from "../../components/login/login.component";
import SignUp from "../../components/sign-up/sign-up.component";
import './sign-in.style.scss';

const SignIn = () => {

    return (
        <div>
            <div className="authbody">
                    <SignUp />

                    <LoginForm />
            </div>
        </div>
    )
}

export default SignIn;