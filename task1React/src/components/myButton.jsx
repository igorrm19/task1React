

const MyButton = ({ label, color, onClick, }) => {
    return (
        <button className="my-button" style={{ backgroundColor: { color }, height: "50px", width: "80px" }} onClick={onClick}>{label}</button>
    )
}

export default MyButton;



