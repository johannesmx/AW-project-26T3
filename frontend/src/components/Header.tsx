import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'

import Form from 'react-bootstrap/Form'
import { NavLink, useNavigate } from 'react-router'
import InputGroup from 'react-bootstrap/InputGroup'
import Button from 'react-bootstrap/Button'
import { useAuth } from '../hooks/useAuth'
import {useEffect} from 'react'

import {UserMenu} from '../components/UserMenu'

interface HeaderProps {
    title: string
    image: string
}

export function Header(props: HeaderProps) {
    const { user, isAuthenticated } = useAuth()

    let NavObjects = (!isAuthenticated) ? [
        { name: 'Home', path: '/'}, 
        { name: 'Login', path: '/login'},
        { name: 'Register', path: '/register'}
    ] :
    []
    // read the VITE_API_URL value in the env file in /frontend
    const API_BASE_URL = import.meta.env.VITE_API_URL

    const NavItems = NavObjects.map( (item,key) => {
        return (
            <Nav.Link key={key} as={NavLink} to={item.path} href={item.path}>{item.name}</Nav.Link>
        )
    })

    let navigate = useNavigate()
    
    const searchHandler = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.target)
        const queryString = data.get('query')
        navigate(`${API_BASE_URL}/search/${queryString}`)
    }
    // const UserProfile = () => {
    //     return (<img style={{maxWidth:'40px'}} src='/images/profiles/DefaultProfile.png'/>)
    // }
    // const UserMenu = () => {
    //     return (!isAuthenticated) ? null : 
    //     ( 
    //     <NavDropdown align='end' title={<UserProfile/>}>
    //         <NavDropdown.Item as={NavLink} to='/dashboard' href='/dashboard'>{user.Name}</NavDropdown.Item>
    //         <NavDropdown.Item as={NavLink} to='/logout' href='/logout'>Logout</NavDropdown.Item>
    //     </NavDropdown>
    //     )
    // }

    return (
        <Navbar expand="lg" className="bg-info-subtle" data-bs-theme="dark">
            <Container fluid>
                <Navbar.Brand as={NavLink} to="/" href="/">
                    <img src={props.image} style={{ width: "80px" }} />
                    {props.title}
                </Navbar.Brand>
              
                <Form id='SearchForm' onSubmit={searchHandler} method='get' className='flex-grow-1' style={{maxWidth:'50vw'}}>
                    <InputGroup>
                        <Form.Control type='search' name='query' placeholder='Search for a product' />
                        <Button type='submit' variant='dark'>Search</Button>
                    </InputGroup>
                </Form>
                 
                <Navbar.Toggle aria-controls="main-nav" />
                <Navbar.Collapse id="main-nav" className='flex-grow-0'>
                    <Nav className="ms-auto align-items-center">
                        {NavItems}
                        <UserMenu auth={isAuthenticated} user={user}/>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}