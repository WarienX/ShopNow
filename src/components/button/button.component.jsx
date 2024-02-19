import './button.style.scss';

const CustomButton = ({label, classType, ...otherAttributes}) => {
    return (
        <button {...otherAttributes}>{label}</button>
    )
}

export default CustomButton;