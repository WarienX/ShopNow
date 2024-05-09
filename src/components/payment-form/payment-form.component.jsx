import { CardElement } from "@stripe/react-stripe-js";

import CustomButton from '../button/button.component';

const PaymentForm = () => {
    return (
        <div>
            <CardElement />
            <CustomButton label="Pay Now" type={"button"} className='btn' />
        </div>
    )
}

export default PaymentForm;