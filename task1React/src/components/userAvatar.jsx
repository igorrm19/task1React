

const userAvatar = ({ imageURL, sizeH, sizeW }) => {
    return (
        <>
            <img src={imageURL} height={sizeH} width={sizeW} />
        </>
    )
}

export default userAvatar;

