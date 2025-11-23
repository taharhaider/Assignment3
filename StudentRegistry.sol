// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StudentRegistry {
    // Structure to store student information
    struct Student {
        string name;
        uint256 rollNumber;
        string department;
        bool isRegistered;
    }
    
    // Mapping to store students
    mapping(address => Student) public students;
    
    // Array to keep track of all registered addresses
    address[] public studentAddresses;
    
    // Events
    event StudentRegistered(address indexed studentAddress, string name, uint256 rollNumber);
    event StudentUpdated(address indexed studentAddress, string name);
    
    // Write function: Register a new student
    function registerStudent(string memory _name, uint256 _rollNumber, string memory _department) public {
        require(!students[msg.sender].isRegistered, "Student already registered");
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(_rollNumber > 0, "Roll number must be greater than 0");
        
        students[msg.sender] = Student(_name, _rollNumber, _department, true);
        studentAddresses.push(msg.sender);
        
        emit StudentRegistered(msg.sender, _name, _rollNumber);
    }
    
    // Write function: Update student information
    function updateStudent(string memory _name, string memory _department) public {
        require(students[msg.sender].isRegistered, "Student not registered");
        require(bytes(_name).length > 0, "Name cannot be empty");
        
        students[msg.sender].name = _name;
        students[msg.sender].department = _department;
        
        emit StudentUpdated(msg.sender, _name);
    }
    
    // Read function: Get student details
    function getStudent(address _studentAddress) public view returns (string memory, uint256, string memory, bool) {
        Student memory student = students[_studentAddress];
        return (student.name, student.rollNumber, student.department, student.isRegistered);
    }
    
    // Read function: Get total number of registered students
    function getTotalStudents() public view returns (uint256) {
        return studentAddresses.length;
    }
    
    // Read function: Check if address is registered
    function isStudentRegistered(address _studentAddress) public view returns (bool) {
        return students[_studentAddress].isRegistered;
    }
}