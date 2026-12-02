import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router";
import { UserProfile } from "./UserProfile";

type UserMenuProps = {
    auth:boolean,
    user:any,
}

export function UserMenu(props:UserMenuProps) {
  return !props.auth ? null : (
    <NavDropdown align="end" title={<UserProfile size={40}/>}>
      <NavDropdown.Item as={NavLink} to="/dashboard" href="/dashboard">
        {props.user.Name}
      </NavDropdown.Item>
      <NavDropdown.Item as={NavLink} to="/profile" href="/profile">
        Profile
      </NavDropdown.Item>
      <NavDropdown.Item as={NavLink} to="/reviews" href="/reviews">
        Reviews
      </NavDropdown.Item>
      <NavDropdown.Item as={NavLink} to="/logout" href="/logout">
        Logout
      </NavDropdown.Item>
    </NavDropdown>
  );
}
