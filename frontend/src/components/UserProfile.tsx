type UserProfileProps = {
    image?:string
    size:number
}
export function UserProfile ( props:UserProfileProps ) {
    const ProfileImage = ( props.image ) ? props.image : '/images/profiles/DefaultProfile.png'
    return (<img style={{maxWidth: props.size + 'px'}} src={ProfileImage} />)
}