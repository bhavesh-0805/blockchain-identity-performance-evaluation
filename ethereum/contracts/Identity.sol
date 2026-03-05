pragma solidity ^0.8.20;

contract Identity {

    struct User {
        string name;
        string email;
        bool exists;
    }

    mapping(address => User) public users;

    event IdentityRegistered(address user, string name, string email);

    function registerIdentity(string memory _name, string memory _email) public {
        require(!users[msg.sender].exists, "User already registered");

        users[msg.sender] = User(_name, _email, true);

        emit IdentityRegistered(msg.sender, _name, _email);
    }

    function verifyIdentity(address _user) public view returns (string memory, string memory) {
        require(users[_user].exists, "User not registered");

        return (users[_user].name, users[_user].email);
    }
}