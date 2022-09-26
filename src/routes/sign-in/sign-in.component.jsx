import { createUserDoc, signInWithGooglePopup } from "../../utils/firebase/firebase.utlis";

const SignIn = () => {

    const logGoogleUser = async () => {
        const resp = await signInWithGooglePopup();
        // console.log(`Google Sign In resp: ${JSON.stringify(resp)}`);

        createUserDoc(resp.user);
    }    

    return (
        <div>
            <h1>Sign In page</h1>
            <button onClick={logGoogleUser}>Google Sign In</button>
        </div>
    )
}

export default SignIn;