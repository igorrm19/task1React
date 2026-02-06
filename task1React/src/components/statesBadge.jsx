

const StatesBadge = ({ status = '' }) => {
    return (
        <>
            {/*if and else*/}
            {status === '' && <p className="badgeOffline">Status Indefinido</p>}
            {status === 'online' && <p className="badgeOnline">Online</p>}
            {status === 'offline' && <p className="badgeOffline">Offline</p>}
        </>
    )
}

export default StatesBadge;

