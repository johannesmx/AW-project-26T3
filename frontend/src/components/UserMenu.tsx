import NavDropdown from "react-bootstrap/NavDropdown";

type UserMenuProps = {
    auth:boolean
}

export function UserMenu(props) {
  return !props.auth ? null : (
    <NavDropdown align="end" title={<UserProfile />}>
      <NavDropdown.Item as={NavLink} to="/dashboard" href="/dashboard">
        {user.Name}
      </NavDropdown.Item>
      <NavDropdown.Item as={NavLink} to="/logout" href="/logout">
        Logout
      </NavDropdown.Item>
    </NavDropdown>
  );
}
