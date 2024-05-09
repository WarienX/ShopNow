import './payment-form.style.scss'
import { CardElement } from "@stripe/react-stripe-js";

import CustomButton from '../button/button.component';

const PaymentForm = () => {
    return (
        <div className="payment-container">
            <CardElement />
            <CustomButton label="Pay Now" type={"button"} className='btn pay-now' />
        </div>
    )
}

export default PaymentForm;