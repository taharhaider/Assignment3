let contract;
let web3;
let userAccount;

// Initialize Web3 connection
async function initWeb3() {
    try {
        // Connect to local Ganache
        web3 = new Web3(new Web3.providers.HttpProvider("http://localhost:7545"));
        
        // Get user account
        const accounts = await web3.eth.getAccounts();
        userAccount = accounts[0];
        
        // Your contract ABI (copy from build/contracts/MyCounter.json)
        const contractABI = [
            {
  "contractName": "StudentRegistry",
  "abi": [
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "studentAddress",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "rollNumber",
          "type": "uint256"
        }
      ],
      "name": "StudentRegistered",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "studentAddress",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "name",
          "type": "string"
        }
      ],
      "name": "StudentUpdated",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "studentAddresses",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "students",
      "outputs": [
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "rollNumber",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "department",
          "type": "string"
        },
        {
          "internalType": "bool",
          "name": "isRegistered",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_name",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_rollNumber",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_department",
          "type": "string"
        }
      ],
      "name": "registerStudent",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_name",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_department",
          "type": "string"
        }
      ],
      "name": "updateStudent",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_studentAddress",
          "type": "address"
        }
      ],
      "name": "getStudent",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [],
      "name": "getTotalStudents",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_studentAddress",
          "type": "address"
        }
      ],
      "name": "isStudentRegistered",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    }
  ],
  "metadata": "{\"compiler\":{\"version\":\"0.8.0+commit.c7dfd78e\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"studentAddress\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"rollNumber\",\"type\":\"uint256\"}],\"name\":\"StudentRegistered\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"studentAddress\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"}],\"name\":\"StudentUpdated\",\"type\":\"event\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"_studentAddress\",\"type\":\"address\"}],\"name\":\"getStudent\",\"outputs\":[{\"internalType\":\"string\",\"name\":\"\",\"type\":\"string\"},{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"},{\"internalType\":\"string\",\"name\":\"\",\"type\":\"string\"},{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"getTotalStudents\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"_studentAddress\",\"type\":\"address\"}],\"name\":\"isStudentRegistered\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"string\",\"name\":\"_name\",\"type\":\"string\"},{\"internalType\":\"uint256\",\"name\":\"_rollNumber\",\"type\":\"uint256\"},{\"internalType\":\"string\",\"name\":\"_department\",\"type\":\"string\"}],\"name\":\"registerStudent\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"studentAddresses\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"students\",\"outputs\":[{\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"internalType\":\"uint256\",\"name\":\"rollNumber\",\"type\":\"uint256\"},{\"internalType\":\"string\",\"name\":\"department\",\"type\":\"string\"},{\"internalType\":\"bool\",\"name\":\"isRegistered\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"string\",\"name\":\"_name\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"_department\",\"type\":\"string\"}],\"name\":\"updateStudent\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"}],\"devdoc\":{\"kind\":\"dev\",\"methods\":{},\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"version\":1}},\"settings\":{\"compilationTarget\":{\"project:/contracts/StudentRegistry.sol\":\"StudentRegistry\"},\"evmVersion\":\"istanbul\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\"},\"optimizer\":{\"enabled\":false,\"runs\":200},\"remappings\":[]},\"sources\":{\"project:/contracts/StudentRegistry.sol\":{\"keccak256\":\"0x9004bc2ab0a83c528cd6caaea68c8cd42408243a9ca0f13b80f2e56ac02e58cd\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1509f6552b51c0e5975ebbe49fdbc2d744bb05a5adda53ac141ce36580e9d93f\",\"dweb:/ipfs/QmRqx6U6CMfGFv2znnAwtuAu4EqPVrBwpPNQnPPJsWYUFP\"]}},\"version\":1}",
  "bytecode": "0x608060405234801561001057600080fd5b50611137806100206000396000f3fe608060405234801561001057600080fd5b506004361061007d5760003560e01c8063a6c807a91161005b578063a6c807a9146100ef578063b5ab682d14610122578063b8b2e42c14610152578063bcd90c99146101825761007d565b806328bcb51a146100825780636b7b44d7146100a05780637cce1c03146100d3575b600080fd5b61008a61019e565b6040516100979190610f10565b60405180910390f35b6100ba60048036038101906100b59190610aec565b6101ab565b6040516100ca9493929190610e3d565b60405180910390f35b6100ed60048036038101906100e89190610b81565b61036c565b005b61010960048036038101906101049190610aec565b610603565b6040516101199493929190610e3d565b60405180910390f35b61013c60048036038101906101379190610c00565b610750565b6040516101499190610db5565b60405180910390f35b61016c60048036038101906101679190610aec565b61078f565b6040516101799190610dd0565b60405180910390f35b61019c60048036038101906101979190610b15565b6107e7565b005b6000600180549050905090565b6060600060606000806000808773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060405180608001604052908160008201805461020d90611032565b80601f016020809104026020016040519081016040528092919081815260200182805461023990611032565b80156102865780601f1061025b57610100808354040283529160200191610286565b820191906000526020600020905b81548152906001019060200180831161026957829003601f168201915b50505050508152602001600182015481526020016002820180546102a990611032565b80601f01602080910402602001604051908101604052809291908181526020018280546102d590611032565b80156103225780601f106102f757610100808354040283529160200191610322565b820191906000526020600020905b81548152906001019060200180831161030557829003601f168201915b505050505081526020016003820160009054906101000a900460ff161515151581525050905080600001518160200151826040015183606001519450945094509450509193509193565b6000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff16156103fb576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016103f290610ed0565b60405180910390fd5b600083511161043f576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161043690610e90565b60405180910390fd5b60008211610482576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161047990610ef0565b60405180910390fd5b6040518060800160405280848152602001838152602001828152602001600115158152506000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008201518160000190805190602001906105009291906109b7565b506020820151816001015560408201518160020190805190602001906105279291906109b7565b5060608201518160030160006101000a81548160ff0219169083151502179055509050506001339080600181540180825580915050600190039060005260206000200160009091909190916101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055503373ffffffffffffffffffffffffffffffffffffffff167f9c9948e5540cad013bb3d06dd108feb894f222ad978608c957d9bd55a5c564e184846040516105f6929190610e0d565b60405180910390a2505050565b600060205280600052604060002060009150905080600001805461062690611032565b80601f016020809104026020016040519081016040528092919081815260200182805461065290611032565b801561069f5780601f106106745761010080835404028352916020019161069f565b820191906000526020600020905b81548152906001019060200180831161068257829003601f168201915b5050505050908060010154908060020180546106ba90611032565b80601f01602080910402602001604051908101604052809291908181526020018280546106e690611032565b80156107335780601f1061070857610100808354040283529160200191610733565b820191906000526020600020905b81548152906001019060200180831161071657829003601f168201915b5050505050908060030160009054906101000a900460ff16905084565b6001818154811061076057600080fd5b906000526020600020016000915054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b60008060008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff169050919050565b6000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff16610875576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161086c90610eb0565b60405180910390fd5b60008251116108b9576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016108b090610e90565b60405180910390fd5b816000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600001908051906020019061090e9291906109b7565b50806000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060020190805190602001906109649291906109b7565b503373ffffffffffffffffffffffffffffffffffffffff167f5d96587cd7638c0254288e0ebecb53200b69da0dd775bcc5be707492a811ed11836040516109ab9190610deb565b60405180910390a25050565b8280546109c390611032565b90600052602060002090601f0160209004810192826109e55760008555610a2c565b82601f106109fe57805160ff1916838001178555610a2c565b82800160010185558215610a2c579182015b82811115610a2b578251825591602001919060010190610a10565b5b509050610a399190610a3d565b5090565b5b80821115610a56576000816000905550600101610a3e565b5090565b6000610a6d610a6884610f5c565b610f2b565b905082815260208101848484011115610a8557600080fd5b610a90848285610ff0565b509392505050565b600081359050610aa7816110d3565b92915050565b600082601f830112610abe57600080fd5b8135610ace848260208601610a5a565b91505092915050565b600081359050610ae6816110ea565b92915050565b600060208284031215610afe57600080fd5b6000610b0c84828501610a98565b91505092915050565b60008060408385031215610b2857600080fd5b600083013567ffffffffffffffff811115610b4257600080fd5b610b4e85828601610aad565b925050602083013567ffffffffffffffff811115610b6b57600080fd5b610b7785828601610aad565b9150509250929050565b600080600060608486031215610b9657600080fd5b600084013567ffffffffffffffff811115610bb057600080fd5b610bbc86828701610aad565b9350506020610bcd86828701610ad7565b925050604084013567ffffffffffffffff811115610bea57600080fd5b610bf686828701610aad565b9150509250925092565b600060208284031215610c1257600080fd5b6000610c2084828501610ad7565b91505092915050565b610c3281610fa8565b82525050565b610c4181610fba565b82525050565b6000610c5282610f8c565b610c5c8185610f97565b9350610c6c818560208601610fff565b610c75816110c2565b840191505092915050565b6000610c8d601483610f97565b91507f4e616d652063616e6e6f7420626520656d7074790000000000000000000000006000830152602082019050919050565b6000610ccd601683610f97565b91507f53747564656e74206e6f742072656769737465726564000000000000000000006000830152602082019050919050565b6000610d0d601a83610f97565b91507f53747564656e7420616c726561647920726567697374657265640000000000006000830152602082019050919050565b6000610d4d602283610f97565b91507f526f6c6c206e756d626572206d7573742062652067726561746572207468616e60008301527f20300000000000000000000000000000000000000000000000000000000000006020830152604082019050919050565b610daf81610fe6565b82525050565b6000602082019050610dca6000830184610c29565b92915050565b6000602082019050610de56000830184610c38565b92915050565b60006020820190508181036000830152610e058184610c47565b905092915050565b60006040820190508181036000830152610e278185610c47565b9050610e366020830184610da6565b9392505050565b60006080820190508181036000830152610e578187610c47565b9050610e666020830186610da6565b8181036040830152610e788185610c47565b9050610e876060830184610c38565b95945050505050565b60006020820190508181036000830152610ea981610c80565b9050919050565b60006020820190508181036000830152610ec981610cc0565b9050919050565b60006020820190508181036000830152610ee981610d00565b9050919050565b60006020820190508181036000830152610f0981610d40565b9050919050565b6000602082019050610f256000830184610da6565b92915050565b6000604051905081810181811067ffffffffffffffff82111715610f5257610f51611093565b5b8060405250919050565b600067ffffffffffffffff821115610f7757610f76611093565b5b601f19601f8301169050602081019050919050565b600081519050919050565b600082825260208201905092915050565b6000610fb382610fc6565b9050919050565b60008115159050919050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b6000819050919050565b82818337600083830152505050565b60005b8381101561101d578082015181840152602081019050611002565b8381111561102c576000848401525b50505050565b6000600282049050600182168061104a57607f821691505b6020821081141561105e5761105d611064565b5b50919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052602260045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b6000601f19601f8301169050919050565b6110dc81610fa8565b81146110e757600080fd5b50565b6110f381610fe6565b81146110fe57600080fd5b5056fea264697066735822122041c83a0f762c080f052442117846ed6166dd0a00857dc8f4c0ec1871e061578864736f6c63430008000033",
  "deployedBytecode": "0x608060405234801561001057600080fd5b506004361061007d5760003560e01c8063a6c807a91161005b578063a6c807a9146100ef578063b5ab682d14610122578063b8b2e42c14610152578063bcd90c99146101825761007d565b806328bcb51a146100825780636b7b44d7146100a05780637cce1c03146100d3575b600080fd5b61008a61019e565b6040516100979190610f10565b60405180910390f35b6100ba60048036038101906100b59190610aec565b6101ab565b6040516100ca9493929190610e3d565b60405180910390f35b6100ed60048036038101906100e89190610b81565b61036c565b005b61010960048036038101906101049190610aec565b610603565b6040516101199493929190610e3d565b60405180910390f35b61013c60048036038101906101379190610c00565b610750565b6040516101499190610db5565b60405180910390f35b61016c60048036038101906101679190610aec565b61078f565b6040516101799190610dd0565b60405180910390f35b61019c60048036038101906101979190610b15565b6107e7565b005b6000600180549050905090565b6060600060606000806000808773ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060405180608001604052908160008201805461020d90611032565b80601f016020809104026020016040519081016040528092919081815260200182805461023990611032565b80156102865780601f1061025b57610100808354040283529160200191610286565b820191906000526020600020905b81548152906001019060200180831161026957829003601f168201915b50505050508152602001600182015481526020016002820180546102a990611032565b80601f01602080910402602001604051908101604052809291908181526020018280546102d590611032565b80156103225780601f106102f757610100808354040283529160200191610322565b820191906000526020600020905b81548152906001019060200180831161030557829003601f168201915b505050505081526020016003820160009054906101000a900460ff161515151581525050905080600001518160200151826040015183606001519450945094509450509193509193565b6000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff16156103fb576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016103f290610ed0565b60405180910390fd5b600083511161043f576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161043690610e90565b60405180910390fd5b60008211610482576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161047990610ef0565b60405180910390fd5b6040518060800160405280848152602001838152602001828152602001600115158152506000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060008201518160000190805190602001906105009291906109b7565b506020820151816001015560408201518160020190805190602001906105279291906109b7565b5060608201518160030160006101000a81548160ff0219169083151502179055509050506001339080600181540180825580915050600190039060005260206000200160009091909190916101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055503373ffffffffffffffffffffffffffffffffffffffff167f9c9948e5540cad013bb3d06dd108feb894f222ad978608c957d9bd55a5c564e184846040516105f6929190610e0d565b60405180910390a2505050565b600060205280600052604060002060009150905080600001805461062690611032565b80601f016020809104026020016040519081016040528092919081815260200182805461065290611032565b801561069f5780601f106106745761010080835404028352916020019161069f565b820191906000526020600020905b81548152906001019060200180831161068257829003601f168201915b5050505050908060010154908060020180546106ba90611032565b80601f01602080910402602001604051908101604052809291908181526020018280546106e690611032565b80156107335780601f1061070857610100808354040283529160200191610733565b820191906000526020600020905b81548152906001019060200180831161071657829003601f168201915b5050505050908060030160009054906101000a900460ff16905084565b6001818154811061076057600080fd5b906000526020600020016000915054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b60008060008373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff169050919050565b6000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060030160009054906101000a900460ff16610875576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161086c90610eb0565b60405180910390fd5b60008251116108b9576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016108b090610e90565b60405180910390fd5b816000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff168152602001908152602001600020600001908051906020019061090e9291906109b7565b50806000803373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16815260200190815260200160002060020190805190602001906109649291906109b7565b503373ffffffffffffffffffffffffffffffffffffffff167f5d96587cd7638c0254288e0ebecb53200b69da0dd775bcc5be707492a811ed11836040516109ab9190610deb565b60405180910390a25050565b8280546109c390611032565b90600052602060002090601f0160209004810192826109e55760008555610a2c565b82601f106109fe57805160ff1916838001178555610a2c565b82800160010185558215610a2c579182015b82811115610a2b578251825591602001919060010190610a10565b5b509050610a399190610a3d565b5090565b5b80821115610a56576000816000905550600101610a3e565b5090565b6000610a6d610a6884610f5c565b610f2b565b905082815260208101848484011115610a8557600080fd5b610a90848285610ff0565b509392505050565b600081359050610aa7816110d3565b92915050565b600082601f830112610abe57600080fd5b8135610ace848260208601610a5a565b91505092915050565b600081359050610ae6816110ea565b92915050565b600060208284031215610afe57600080fd5b6000610b0c84828501610a98565b91505092915050565b60008060408385031215610b2857600080fd5b600083013567ffffffffffffffff811115610b4257600080fd5b610b4e85828601610aad565b925050602083013567ffffffffffffffff811115610b6b57600080fd5b610b7785828601610aad565b9150509250929050565b600080600060608486031215610b9657600080fd5b600084013567ffffffffffffffff811115610bb057600080fd5b610bbc86828701610aad565b9350506020610bcd86828701610ad7565b925050604084013567ffffffffffffffff811115610bea57600080fd5b610bf686828701610aad565b9150509250925092565b600060208284031215610c1257600080fd5b6000610c2084828501610ad7565b91505092915050565b610c3281610fa8565b82525050565b610c4181610fba565b82525050565b6000610c5282610f8c565b610c5c8185610f97565b9350610c6c818560208601610fff565b610c75816110c2565b840191505092915050565b6000610c8d601483610f97565b91507f4e616d652063616e6e6f7420626520656d7074790000000000000000000000006000830152602082019050919050565b6000610ccd601683610f97565b91507f53747564656e74206e6f742072656769737465726564000000000000000000006000830152602082019050919050565b6000610d0d601a83610f97565b91507f53747564656e7420616c726561647920726567697374657265640000000000006000830152602082019050919050565b6000610d4d602283610f97565b91507f526f6c6c206e756d626572206d7573742062652067726561746572207468616e60008301527f20300000000000000000000000000000000000000000000000000000000000006020830152604082019050919050565b610daf81610fe6565b82525050565b6000602082019050610dca6000830184610c29565b92915050565b6000602082019050610de56000830184610c38565b92915050565b60006020820190508181036000830152610e058184610c47565b905092915050565b60006040820190508181036000830152610e278185610c47565b9050610e366020830184610da6565b9392505050565b60006080820190508181036000830152610e578187610c47565b9050610e666020830186610da6565b8181036040830152610e788185610c47565b9050610e876060830184610c38565b95945050505050565b60006020820190508181036000830152610ea981610c80565b9050919050565b60006020820190508181036000830152610ec981610cc0565b9050919050565b60006020820190508181036000830152610ee981610d00565b9050919050565b60006020820190508181036000830152610f0981610d40565b9050919050565b6000602082019050610f256000830184610da6565b92915050565b6000604051905081810181811067ffffffffffffffff82111715610f5257610f51611093565b5b8060405250919050565b600067ffffffffffffffff821115610f7757610f76611093565b5b601f19601f8301169050602081019050919050565b600081519050919050565b600082825260208201905092915050565b6000610fb382610fc6565b9050919050565b60008115159050919050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b6000819050919050565b82818337600083830152505050565b60005b8381101561101d578082015181840152602081019050611002565b8381111561102c576000848401525b50505050565b6000600282049050600182168061104a57607f821691505b6020821081141561105e5761105d611064565b5b50919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052602260045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b6000601f19601f8301169050919050565b6110dc81610fa8565b81146110e757600080fd5b50565b6110f381610fe6565b81146110fe57600080fd5b5056fea264697066735822122041c83a0f762c080f052442117846ed6166dd0a00857dc8f4c0ec1871e061578864736f6c63430008000033",
  "immutableReferences": {},
  "generatedSources": [],
  "deployedGeneratedSources": [
    {
      "ast": {
        "nodeType": "YulBlock",
        "src": "0:11685:1",
        "statements": [
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "91:260:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "101:74:1",
                  "value": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "167:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "array_allocation_size_t_string_memory_ptr",
                          "nodeType": "YulIdentifier",
                          "src": "125:41:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "125:49:1"
                      }
                    ],
                    "functionName": {
                      "name": "allocateMemory",
                      "nodeType": "YulIdentifier",
                      "src": "110:14:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "110:65:1"
                  },
                  "variableNames": [
                    {
                      "name": "array",
                      "nodeType": "YulIdentifier",
                      "src": "101:5:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "array",
                        "nodeType": "YulIdentifier",
                        "src": "191:5:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "198:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "184:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "184:21:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "184:21:1"
                },
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "214:27:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "array",
                        "nodeType": "YulIdentifier",
                        "src": "229:5:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "236:4:1",
                        "type": "",
                        "value": "0x20"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "225:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "225:16:1"
                  },
                  "variables": [
                    {
                      "name": "dst",
                      "nodeType": "YulTypedName",
                      "src": "218:3:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "279:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "288:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "291:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "281:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "281:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "281:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "src",
                            "nodeType": "YulIdentifier",
                            "src": "260:3:1"
                          },
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "265:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "256:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "256:16:1"
                      },
                      {
                        "name": "end",
                        "nodeType": "YulIdentifier",
                        "src": "274:3:1"
                      }
                    ],
                    "functionName": {
                      "name": "gt",
                      "nodeType": "YulIdentifier",
                      "src": "253:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "253:25:1"
                  },
                  "nodeType": "YulIf",
                  "src": "250:2:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "src",
                        "nodeType": "YulIdentifier",
                        "src": "328:3:1"
                      },
                      {
                        "name": "dst",
                        "nodeType": "YulIdentifier",
                        "src": "333:3:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "338:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "copy_calldata_to_memory",
                      "nodeType": "YulIdentifier",
                      "src": "304:23:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "304:41:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "304:41:1"
                }
              ]
            },
            "name": "abi_decode_available_length_t_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "src",
                "nodeType": "YulTypedName",
                "src": "64:3:1",
                "type": ""
              },
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "69:6:1",
                "type": ""
              },
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "77:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "array",
                "nodeType": "YulTypedName",
                "src": "85:5:1",
                "type": ""
              }
            ],
            "src": "7:344:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "409:87:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "419:29:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "offset",
                        "nodeType": "YulIdentifier",
                        "src": "441:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "calldataload",
                      "nodeType": "YulIdentifier",
                      "src": "428:12:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "428:20:1"
                  },
                  "variableNames": [
                    {
                      "name": "value",
                      "nodeType": "YulIdentifier",
                      "src": "419:5:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "484:5:1"
                      }
                    ],
                    "functionName": {
                      "name": "validator_revert_t_address",
                      "nodeType": "YulIdentifier",
                      "src": "457:26:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "457:33:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "457:33:1"
                }
              ]
            },
            "name": "abi_decode_t_address",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "offset",
                "nodeType": "YulTypedName",
                "src": "387:6:1",
                "type": ""
              },
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "395:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "403:5:1",
                "type": ""
              }
            ],
            "src": "357:139:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "578:211:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "627:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "636:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "639:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "629:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "629:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "629:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "606:6:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "614:4:1",
                                "type": "",
                                "value": "0x1f"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "602:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "602:17:1"
                          },
                          {
                            "name": "end",
                            "nodeType": "YulIdentifier",
                            "src": "621:3:1"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nodeType": "YulIdentifier",
                          "src": "598:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "598:27:1"
                      }
                    ],
                    "functionName": {
                      "name": "iszero",
                      "nodeType": "YulIdentifier",
                      "src": "591:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "591:35:1"
                  },
                  "nodeType": "YulIf",
                  "src": "588:2:1"
                },
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "652:34:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "offset",
                        "nodeType": "YulIdentifier",
                        "src": "679:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "calldataload",
                      "nodeType": "YulIdentifier",
                      "src": "666:12:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "666:20:1"
                  },
                  "variables": [
                    {
                      "name": "length",
                      "nodeType": "YulTypedName",
                      "src": "656:6:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "695:88:1",
                  "value": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "756:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "764:4:1",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "752:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "752:17:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "771:6:1"
                      },
                      {
                        "name": "end",
                        "nodeType": "YulIdentifier",
                        "src": "779:3:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_decode_available_length_t_string_memory_ptr",
                      "nodeType": "YulIdentifier",
                      "src": "704:47:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "704:79:1"
                  },
                  "variableNames": [
                    {
                      "name": "array",
                      "nodeType": "YulIdentifier",
                      "src": "695:5:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_decode_t_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "offset",
                "nodeType": "YulTypedName",
                "src": "556:6:1",
                "type": ""
              },
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "564:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "array",
                "nodeType": "YulTypedName",
                "src": "572:5:1",
                "type": ""
              }
            ],
            "src": "516:273:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "847:87:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "857:29:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "offset",
                        "nodeType": "YulIdentifier",
                        "src": "879:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "calldataload",
                      "nodeType": "YulIdentifier",
                      "src": "866:12:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "866:20:1"
                  },
                  "variableNames": [
                    {
                      "name": "value",
                      "nodeType": "YulIdentifier",
                      "src": "857:5:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "922:5:1"
                      }
                    ],
                    "functionName": {
                      "name": "validator_revert_t_uint256",
                      "nodeType": "YulIdentifier",
                      "src": "895:26:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "895:33:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "895:33:1"
                }
              ]
            },
            "name": "abi_decode_t_uint256",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "offset",
                "nodeType": "YulTypedName",
                "src": "825:6:1",
                "type": ""
              },
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "833:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "841:5:1",
                "type": ""
              }
            ],
            "src": "795:139:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "1006:196:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "1052:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "1061:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "1064:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "1054:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "1054:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "1054:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1027:7:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "1036:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "1023:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1023:23:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "1048:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "slt",
                      "nodeType": "YulIdentifier",
                      "src": "1019:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "1019:32:1"
                  },
                  "nodeType": "YulIf",
                  "src": "1016:2:1"
                },
                {
                  "nodeType": "YulBlock",
                  "src": "1078:117:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1093:15:1",
                      "value": {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "1107:1:1",
                        "type": "",
                        "value": "0"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "1097:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "1122:63:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "1157:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "1168:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1153:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1153:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1177:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_address",
                          "nodeType": "YulIdentifier",
                          "src": "1132:20:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1132:53:1"
                      },
                      "variableNames": [
                        {
                          "name": "value0",
                          "nodeType": "YulIdentifier",
                          "src": "1122:6:1"
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            "name": "abi_decode_tuple_t_address",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "976:9:1",
                "type": ""
              },
              {
                "name": "dataEnd",
                "nodeType": "YulTypedName",
                "src": "987:7:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "999:6:1",
                "type": ""
              }
            ],
            "src": "940:262:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "1311:530:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "1357:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "1366:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "1369:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "1359:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "1359:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "1359:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1332:7:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "1341:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "1328:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1328:23:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "1353:2:1",
                        "type": "",
                        "value": "64"
                      }
                    ],
                    "functionName": {
                      "name": "slt",
                      "nodeType": "YulIdentifier",
                      "src": "1324:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "1324:32:1"
                  },
                  "nodeType": "YulIf",
                  "src": "1321:2:1"
                },
                {
                  "nodeType": "YulBlock",
                  "src": "1383:220:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1398:45:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "1429:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "1440:1:1",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1425:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1425:17:1"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nodeType": "YulIdentifier",
                          "src": "1412:12:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1412:31:1"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "1402:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1490:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1499:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1502:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "1492:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1492:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1492:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "1462:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "1470:18:1",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "1459:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1459:30:1"
                      },
                      "nodeType": "YulIf",
                      "src": "1456:2:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "1520:73:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "1565:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "1576:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1561:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1561:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1585:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_string_memory_ptr",
                          "nodeType": "YulIdentifier",
                          "src": "1530:30:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1530:63:1"
                      },
                      "variableNames": [
                        {
                          "name": "value0",
                          "nodeType": "YulIdentifier",
                          "src": "1520:6:1"
                        }
                      ]
                    }
                  ]
                },
                {
                  "nodeType": "YulBlock",
                  "src": "1613:221:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1628:46:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "1659:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "1670:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1655:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1655:18:1"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nodeType": "YulIdentifier",
                          "src": "1642:12:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1642:32:1"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "1632:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1721:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1730:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1733:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "1723:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1723:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1723:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "1693:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "1701:18:1",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "1690:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1690:30:1"
                      },
                      "nodeType": "YulIf",
                      "src": "1687:2:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "1751:73:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "1796:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "1807:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1792:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1792:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1816:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_string_memory_ptr",
                          "nodeType": "YulIdentifier",
                          "src": "1761:30:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1761:63:1"
                      },
                      "variableNames": [
                        {
                          "name": "value1",
                          "nodeType": "YulIdentifier",
                          "src": "1751:6:1"
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            "name": "abi_decode_tuple_t_string_memory_ptrt_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "1273:9:1",
                "type": ""
              },
              {
                "name": "dataEnd",
                "nodeType": "YulTypedName",
                "src": "1284:7:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "1296:6:1",
                "type": ""
              },
              {
                "name": "value1",
                "nodeType": "YulTypedName",
                "src": "1304:6:1",
                "type": ""
              }
            ],
            "src": "1208:633:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "1967:658:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "2013:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "2022:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "2025:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "2015:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "2015:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "2015:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1988:7:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "1997:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "1984:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1984:23:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "2009:2:1",
                        "type": "",
                        "value": "96"
                      }
                    ],
                    "functionName": {
                      "name": "slt",
                      "nodeType": "YulIdentifier",
                      "src": "1980:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "1980:32:1"
                  },
                  "nodeType": "YulIf",
                  "src": "1977:2:1"
                },
                {
                  "nodeType": "YulBlock",
                  "src": "2039:220:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2054:45:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2085:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "2096:1:1",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2081:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2081:17:1"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nodeType": "YulIdentifier",
                          "src": "2068:12:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2068:31:1"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "2058:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2146:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2155:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2158:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2148:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2148:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2148:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "2118:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "2126:18:1",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "2115:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2115:30:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2112:2:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "2176:73:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2221:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "2232:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2217:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2217:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2241:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_string_memory_ptr",
                          "nodeType": "YulIdentifier",
                          "src": "2186:30:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2186:63:1"
                      },
                      "variableNames": [
                        {
                          "name": "value0",
                          "nodeType": "YulIdentifier",
                          "src": "2176:6:1"
                        }
                      ]
                    }
                  ]
                },
                {
                  "nodeType": "YulBlock",
                  "src": "2269:118:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2284:16:1",
                      "value": {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "2298:2:1",
                        "type": "",
                        "value": "32"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "2288:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "2314:63:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2349:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "2360:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2345:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2345:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2369:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_uint256",
                          "nodeType": "YulIdentifier",
                          "src": "2324:20:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2324:53:1"
                      },
                      "variableNames": [
                        {
                          "name": "value1",
                          "nodeType": "YulIdentifier",
                          "src": "2314:6:1"
                        }
                      ]
                    }
                  ]
                },
                {
                  "nodeType": "YulBlock",
                  "src": "2397:221:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2412:46:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2443:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "2454:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2439:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2439:18:1"
                          }
                        ],
                        "functionName": {
                          "name": "calldataload",
                          "nodeType": "YulIdentifier",
                          "src": "2426:12:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2426:32:1"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "2416:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2505:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2514:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2517:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2507:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2507:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2507:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "2477:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "2485:18:1",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "2474:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2474:30:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2471:2:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "2535:73:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2580:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "2591:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2576:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2576:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2600:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_string_memory_ptr",
                          "nodeType": "YulIdentifier",
                          "src": "2545:30:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2545:63:1"
                      },
                      "variableNames": [
                        {
                          "name": "value2",
                          "nodeType": "YulIdentifier",
                          "src": "2535:6:1"
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            "name": "abi_decode_tuple_t_string_memory_ptrt_uint256t_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "1921:9:1",
                "type": ""
              },
              {
                "name": "dataEnd",
                "nodeType": "YulTypedName",
                "src": "1932:7:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "1944:6:1",
                "type": ""
              },
              {
                "name": "value1",
                "nodeType": "YulTypedName",
                "src": "1952:6:1",
                "type": ""
              },
              {
                "name": "value2",
                "nodeType": "YulTypedName",
                "src": "1960:6:1",
                "type": ""
              }
            ],
            "src": "1847:778:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "2697:196:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "2743:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "2752:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "2755:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "2745:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "2745:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "2745:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2718:7:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "2727:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "2714:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2714:23:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "2739:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "slt",
                      "nodeType": "YulIdentifier",
                      "src": "2710:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "2710:32:1"
                  },
                  "nodeType": "YulIf",
                  "src": "2707:2:1"
                },
                {
                  "nodeType": "YulBlock",
                  "src": "2769:117:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2784:15:1",
                      "value": {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "2798:1:1",
                        "type": "",
                        "value": "0"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "2788:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "2813:63:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2848:9:1"
                              },
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "2859:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2844:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2844:22:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2868:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "abi_decode_t_uint256",
                          "nodeType": "YulIdentifier",
                          "src": "2823:20:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2823:53:1"
                      },
                      "variableNames": [
                        {
                          "name": "value0",
                          "nodeType": "YulIdentifier",
                          "src": "2813:6:1"
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            "name": "abi_decode_tuple_t_uint256",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "2667:9:1",
                "type": ""
              },
              {
                "name": "dataEnd",
                "nodeType": "YulTypedName",
                "src": "2678:7:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "2690:6:1",
                "type": ""
              }
            ],
            "src": "2631:262:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "2964:53:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "2981:3:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "3004:5:1"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_address",
                          "nodeType": "YulIdentifier",
                          "src": "2986:17:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2986:24:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "2974:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "2974:37:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "2974:37:1"
                }
              ]
            },
            "name": "abi_encode_t_address_to_t_address_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "2952:5:1",
                "type": ""
              },
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "2959:3:1",
                "type": ""
              }
            ],
            "src": "2899:118:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "3082:50:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3099:3:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "3119:5:1"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_bool",
                          "nodeType": "YulIdentifier",
                          "src": "3104:14:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3104:21:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "3092:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3092:34:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "3092:34:1"
                }
              ]
            },
            "name": "abi_encode_t_bool_to_t_bool_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "3070:5:1",
                "type": ""
              },
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "3077:3:1",
                "type": ""
              }
            ],
            "src": "3023:109:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "3230:272:1",
              "statements": [
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "3240:53:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "3287:5:1"
                      }
                    ],
                    "functionName": {
                      "name": "array_length_t_string_memory_ptr",
                      "nodeType": "YulIdentifier",
                      "src": "3254:32:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3254:39:1"
                  },
                  "variables": [
                    {
                      "name": "length",
                      "nodeType": "YulTypedName",
                      "src": "3244:6:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "3302:78:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3368:3:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "3373:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "3309:58:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3309:71:1"
                  },
                  "variableNames": [
                    {
                      "name": "pos",
                      "nodeType": "YulIdentifier",
                      "src": "3302:3:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "3415:5:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3422:4:1",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "3411:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3411:16:1"
                      },
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3429:3:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "3434:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "copy_memory_to_memory",
                      "nodeType": "YulIdentifier",
                      "src": "3389:21:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3389:52:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "3389:52:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "3450:46:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3461:3:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "3488:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "round_up_to_mul_of_32",
                          "nodeType": "YulIdentifier",
                          "src": "3466:21:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3466:29:1"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "3457:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3457:39:1"
                  },
                  "variableNames": [
                    {
                      "name": "end",
                      "nodeType": "YulIdentifier",
                      "src": "3450:3:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "3211:5:1",
                "type": ""
              },
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "3218:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "3226:3:1",
                "type": ""
              }
            ],
            "src": "3138:364:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "3654:172:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "3664:74:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3730:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "3735:2:1",
                        "type": "",
                        "value": "20"
                      }
                    ],
                    "functionName": {
                      "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "3671:58:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3671:67:1"
                  },
                  "variableNames": [
                    {
                      "name": "pos",
                      "nodeType": "YulIdentifier",
                      "src": "3664:3:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "pos",
                            "nodeType": "YulIdentifier",
                            "src": "3759:3:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3764:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "3755:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3755:11:1"
                      },
                      {
                        "kind": "string",
                        "nodeType": "YulLiteral",
                        "src": "3768:22:1",
                        "type": "",
                        "value": "Name cannot be empty"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "3748:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3748:43:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "3748:43:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "3801:19:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "3812:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "3817:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "3808:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3808:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "end",
                      "nodeType": "YulIdentifier",
                      "src": "3801:3:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a_to_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "3642:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "3650:3:1",
                "type": ""
              }
            ],
            "src": "3508:318:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "3978:174:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "3988:74:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4054:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4059:2:1",
                        "type": "",
                        "value": "22"
                      }
                    ],
                    "functionName": {
                      "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "3995:58:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "3995:67:1"
                  },
                  "variableNames": [
                    {
                      "name": "pos",
                      "nodeType": "YulIdentifier",
                      "src": "3988:3:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "pos",
                            "nodeType": "YulIdentifier",
                            "src": "4083:3:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4088:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4079:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4079:11:1"
                      },
                      {
                        "kind": "string",
                        "nodeType": "YulLiteral",
                        "src": "4092:24:1",
                        "type": "",
                        "value": "Student not registered"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "4072:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4072:45:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "4072:45:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "4127:19:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4138:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4143:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "4134:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4134:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "end",
                      "nodeType": "YulIdentifier",
                      "src": "4127:3:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e_to_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "3966:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "3974:3:1",
                "type": ""
              }
            ],
            "src": "3832:320:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "4304:178:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "4314:74:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4380:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4385:2:1",
                        "type": "",
                        "value": "26"
                      }
                    ],
                    "functionName": {
                      "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "4321:58:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4321:67:1"
                  },
                  "variableNames": [
                    {
                      "name": "pos",
                      "nodeType": "YulIdentifier",
                      "src": "4314:3:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "pos",
                            "nodeType": "YulIdentifier",
                            "src": "4409:3:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4414:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4405:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4405:11:1"
                      },
                      {
                        "kind": "string",
                        "nodeType": "YulLiteral",
                        "src": "4418:28:1",
                        "type": "",
                        "value": "Student already registered"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "4398:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4398:49:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "4398:49:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "4457:19:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4468:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4473:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "4464:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4464:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "end",
                      "nodeType": "YulIdentifier",
                      "src": "4457:3:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998_to_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "4292:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "4300:3:1",
                "type": ""
              }
            ],
            "src": "4158:324:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "4634:220:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "4644:74:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4710:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4715:2:1",
                        "type": "",
                        "value": "34"
                      }
                    ],
                    "functionName": {
                      "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "4651:58:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4651:67:1"
                  },
                  "variableNames": [
                    {
                      "name": "pos",
                      "nodeType": "YulIdentifier",
                      "src": "4644:3:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "pos",
                            "nodeType": "YulIdentifier",
                            "src": "4739:3:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4744:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4735:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4735:11:1"
                      },
                      {
                        "kind": "string",
                        "nodeType": "YulLiteral",
                        "src": "4748:34:1",
                        "type": "",
                        "value": "Roll number must be greater than"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "4728:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4728:55:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "4728:55:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "pos",
                            "nodeType": "YulIdentifier",
                            "src": "4804:3:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4809:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4800:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4800:12:1"
                      },
                      {
                        "kind": "string",
                        "nodeType": "YulLiteral",
                        "src": "4814:4:1",
                        "type": "",
                        "value": " 0"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "4793:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4793:26:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "4793:26:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "4829:19:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4840:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "4845:2:1",
                        "type": "",
                        "value": "64"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "4836:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4836:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "end",
                      "nodeType": "YulIdentifier",
                      "src": "4829:3:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4_to_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "4622:3:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "end",
                "nodeType": "YulTypedName",
                "src": "4630:3:1",
                "type": ""
              }
            ],
            "src": "4488:366:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "4925:53:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "4942:3:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "4965:5:1"
                          }
                        ],
                        "functionName": {
                          "name": "cleanup_t_uint256",
                          "nodeType": "YulIdentifier",
                          "src": "4947:17:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4947:24:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "4935:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "4935:37:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "4935:37:1"
                }
              ]
            },
            "name": "abi_encode_t_uint256_to_t_uint256_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "4913:5:1",
                "type": ""
              },
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "4920:3:1",
                "type": ""
              }
            ],
            "src": "4860:118:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "5082:124:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "5092:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "5104:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "5115:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "5100:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5100:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5092:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "5172:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5185:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5196:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5181:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5181:17:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_address_to_t_address_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "5128:43:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5128:71:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "5128:71:1"
                }
              ]
            },
            "name": "abi_encode_tuple_t_address__to_t_address__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "5054:9:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "5066:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "5077:4:1",
                "type": ""
              }
            ],
            "src": "4984:222:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "5304:118:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "5314:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "5326:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "5337:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "5322:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5322:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5314:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "5388:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5401:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5412:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5397:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5397:17:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_bool_to_t_bool_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "5350:37:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5350:65:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "5350:65:1"
                }
              ]
            },
            "name": "abi_encode_tuple_t_bool__to_t_bool__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "5276:9:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "5288:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "5299:4:1",
                "type": ""
              }
            ],
            "src": "5212:210:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "5546:195:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "5556:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "5568:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "5579:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "5564:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5564:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5556:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5603:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5614:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5599:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5599:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "5622:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5628:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "5618:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5618:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "5592:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5592:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "5592:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "5648:86:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "5720:6:1"
                      },
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "5729:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "5656:63:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5656:78:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5648:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_tuple_t_string_memory_ptr__to_t_string_memory_ptr__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "5518:9:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "5530:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "5541:4:1",
                "type": ""
              }
            ],
            "src": "5428:313:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "5893:277:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "5903:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "5915:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "5926:2:1",
                        "type": "",
                        "value": "64"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "5911:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5911:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5903:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5950:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5961:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5946:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5946:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "5969:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5975:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "5965:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5965:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "5939:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "5939:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "5939:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "5995:86:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "6067:6:1"
                      },
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "6076:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6003:63:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6003:78:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "5995:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value1",
                        "nodeType": "YulIdentifier",
                        "src": "6135:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6148:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6159:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6144:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6144:18:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_uint256_to_t_uint256_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6091:43:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6091:72:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "6091:72:1"
                }
              ]
            },
            "name": "abi_encode_tuple_t_string_memory_ptr_t_uint256__to_t_string_memory_ptr_t_uint256__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "5857:9:1",
                "type": ""
              },
              {
                "name": "value1",
                "nodeType": "YulTypedName",
                "src": "5869:6:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "5877:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "5888:4:1",
                "type": ""
              }
            ],
            "src": "5747:423:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "6392:507:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "6402:27:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "6414:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "6425:3:1",
                        "type": "",
                        "value": "128"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "6410:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6410:19:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "6402:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6450:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6461:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6446:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6446:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "6469:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6475:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "6465:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6465:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "6439:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6439:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "6439:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "6495:86:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "6567:6:1"
                      },
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "6576:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6503:63:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6503:78:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "6495:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value1",
                        "nodeType": "YulIdentifier",
                        "src": "6635:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6648:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6659:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6644:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6644:18:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_uint256_to_t_uint256_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6591:43:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6591:72:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "6591:72:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6684:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6695:2:1",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6680:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6680:18:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "6704:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6710:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "6700:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6700:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "6673:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6673:48:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "6673:48:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "6730:86:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value2",
                        "nodeType": "YulIdentifier",
                        "src": "6802:6:1"
                      },
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "6811:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6738:63:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6738:78:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "6730:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value3",
                        "nodeType": "YulIdentifier",
                        "src": "6864:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6877:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6888:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6873:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6873:18:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_bool_to_t_bool_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "6826:37:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "6826:66:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "6826:66:1"
                }
              ]
            },
            "name": "abi_encode_tuple_t_string_memory_ptr_t_uint256_t_string_memory_ptr_t_bool__to_t_string_memory_ptr_t_uint256_t_string_memory_ptr_t_bool__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "6340:9:1",
                "type": ""
              },
              {
                "name": "value3",
                "nodeType": "YulTypedName",
                "src": "6352:6:1",
                "type": ""
              },
              {
                "name": "value2",
                "nodeType": "YulTypedName",
                "src": "6360:6:1",
                "type": ""
              },
              {
                "name": "value1",
                "nodeType": "YulTypedName",
                "src": "6368:6:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "6376:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "6387:4:1",
                "type": ""
              }
            ],
            "src": "6176:723:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "7076:248:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "7086:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "7098:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "7109:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "7094:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7094:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "7086:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "7133:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "7144:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "7129:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7129:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "7152:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "7158:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "7148:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7148:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "7122:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7122:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "7122:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "7178:139:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "7312:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "7186:124:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7186:131:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "7178:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_tuple_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a__to_t_string_memory_ptr__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "7056:9:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "7071:4:1",
                "type": ""
              }
            ],
            "src": "6905:419:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "7501:248:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "7511:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "7523:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "7534:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "7519:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7519:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "7511:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "7558:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "7569:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "7554:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7554:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "7577:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "7583:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "7573:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7573:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "7547:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7547:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "7547:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "7603:139:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "7737:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "7611:124:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7611:131:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "7603:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_tuple_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e__to_t_string_memory_ptr__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "7481:9:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "7496:4:1",
                "type": ""
              }
            ],
            "src": "7330:419:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "7926:248:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "7936:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "7948:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "7959:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "7944:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7944:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "7936:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "7983:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "7994:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "7979:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7979:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "8002:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "8008:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "7998:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "7998:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "7972:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "7972:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "7972:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "8028:139:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "8162:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "8036:124:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8036:131:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "8028:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_tuple_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998__to_t_string_memory_ptr__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "7906:9:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "7921:4:1",
                "type": ""
              }
            ],
            "src": "7755:419:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "8351:248:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "8361:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "8373:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "8384:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "8369:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8369:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "8361:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "8408:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "8419:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "8404:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "8404:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "tail",
                            "nodeType": "YulIdentifier",
                            "src": "8427:4:1"
                          },
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "8433:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "8423:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "8423:20:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "8397:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8397:47:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "8397:47:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "8453:139:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "tail",
                        "nodeType": "YulIdentifier",
                        "src": "8587:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4_to_t_string_memory_ptr_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "8461:124:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8461:131:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "8453:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "abi_encode_tuple_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4__to_t_string_memory_ptr__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "8331:9:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "8346:4:1",
                "type": ""
              }
            ],
            "src": "8180:419:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "8703:124:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "8713:26:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "headStart",
                        "nodeType": "YulIdentifier",
                        "src": "8725:9:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "8736:2:1",
                        "type": "",
                        "value": "32"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "8721:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8721:18:1"
                  },
                  "variableNames": [
                    {
                      "name": "tail",
                      "nodeType": "YulIdentifier",
                      "src": "8713:4:1"
                    }
                  ]
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "value0",
                        "nodeType": "YulIdentifier",
                        "src": "8793:6:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "8806:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "8817:1:1",
                            "type": "",
                            "value": "0"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "8802:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "8802:17:1"
                      }
                    ],
                    "functionName": {
                      "name": "abi_encode_t_uint256_to_t_uint256_fromStack",
                      "nodeType": "YulIdentifier",
                      "src": "8749:43:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8749:71:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "8749:71:1"
                }
              ]
            },
            "name": "abi_encode_tuple_t_uint256__to_t_uint256__fromStack_reversed",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "headStart",
                "nodeType": "YulTypedName",
                "src": "8675:9:1",
                "type": ""
              },
              {
                "name": "value0",
                "nodeType": "YulTypedName",
                "src": "8687:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "tail",
                "nodeType": "YulTypedName",
                "src": "8698:4:1",
                "type": ""
              }
            ],
            "src": "8605:222:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "8873:243:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "8883:19:1",
                  "value": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "8899:2:1",
                        "type": "",
                        "value": "64"
                      }
                    ],
                    "functionName": {
                      "name": "mload",
                      "nodeType": "YulIdentifier",
                      "src": "8893:5:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8893:9:1"
                  },
                  "variableNames": [
                    {
                      "name": "memPtr",
                      "nodeType": "YulIdentifier",
                      "src": "8883:6:1"
                    }
                  ]
                },
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "8911:35:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "memPtr",
                        "nodeType": "YulIdentifier",
                        "src": "8933:6:1"
                      },
                      {
                        "name": "size",
                        "nodeType": "YulIdentifier",
                        "src": "8941:4:1"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "8929:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8929:17:1"
                  },
                  "variables": [
                    {
                      "name": "newFreePtr",
                      "nodeType": "YulTypedName",
                      "src": "8915:10:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "9057:22:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [],
                          "functionName": {
                            "name": "panic_error_0x41",
                            "nodeType": "YulIdentifier",
                            "src": "9059:16:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "9059:18:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "9059:18:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "newFreePtr",
                            "nodeType": "YulIdentifier",
                            "src": "9000:10:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "9012:18:1",
                            "type": "",
                            "value": "0xffffffffffffffff"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "8997:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "8997:34:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "newFreePtr",
                            "nodeType": "YulIdentifier",
                            "src": "9036:10:1"
                          },
                          {
                            "name": "memPtr",
                            "nodeType": "YulIdentifier",
                            "src": "9048:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "lt",
                          "nodeType": "YulIdentifier",
                          "src": "9033:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "9033:22:1"
                      }
                    ],
                    "functionName": {
                      "name": "or",
                      "nodeType": "YulIdentifier",
                      "src": "8994:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "8994:62:1"
                  },
                  "nodeType": "YulIf",
                  "src": "8991:2:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "9095:2:1",
                        "type": "",
                        "value": "64"
                      },
                      {
                        "name": "newFreePtr",
                        "nodeType": "YulIdentifier",
                        "src": "9099:10:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "9088:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9088:22:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "9088:22:1"
                }
              ]
            },
            "name": "allocateMemory",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "size",
                "nodeType": "YulTypedName",
                "src": "8857:4:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "memPtr",
                "nodeType": "YulTypedName",
                "src": "8866:6:1",
                "type": ""
              }
            ],
            "src": "8833:283:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9189:265:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "9294:22:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [],
                          "functionName": {
                            "name": "panic_error_0x41",
                            "nodeType": "YulIdentifier",
                            "src": "9296:16:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "9296:18:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "9296:18:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "9266:6:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "9274:18:1",
                        "type": "",
                        "value": "0xffffffffffffffff"
                      }
                    ],
                    "functionName": {
                      "name": "gt",
                      "nodeType": "YulIdentifier",
                      "src": "9263:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9263:30:1"
                  },
                  "nodeType": "YulIf",
                  "src": "9260:2:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "9346:41:1",
                  "value": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "9362:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "9370:4:1",
                            "type": "",
                            "value": "0x1f"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "9358:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "9358:17:1"
                      },
                      {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "9381:4:1",
                            "type": "",
                            "value": "0x1f"
                          }
                        ],
                        "functionName": {
                          "name": "not",
                          "nodeType": "YulIdentifier",
                          "src": "9377:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "9377:9:1"
                      }
                    ],
                    "functionName": {
                      "name": "and",
                      "nodeType": "YulIdentifier",
                      "src": "9354:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9354:33:1"
                  },
                  "variableNames": [
                    {
                      "name": "size",
                      "nodeType": "YulIdentifier",
                      "src": "9346:4:1"
                    }
                  ]
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "9424:23:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "size",
                        "nodeType": "YulIdentifier",
                        "src": "9436:4:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "9442:4:1",
                        "type": "",
                        "value": "0x20"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "9432:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9432:15:1"
                  },
                  "variableNames": [
                    {
                      "name": "size",
                      "nodeType": "YulIdentifier",
                      "src": "9424:4:1"
                    }
                  ]
                }
              ]
            },
            "name": "array_allocation_size_t_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "9173:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "size",
                "nodeType": "YulTypedName",
                "src": "9184:4:1",
                "type": ""
              }
            ],
            "src": "9122:332:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9519:40:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "9530:22:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "9546:5:1"
                      }
                    ],
                    "functionName": {
                      "name": "mload",
                      "nodeType": "YulIdentifier",
                      "src": "9540:5:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9540:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "length",
                      "nodeType": "YulIdentifier",
                      "src": "9530:6:1"
                    }
                  ]
                }
              ]
            },
            "name": "array_length_t_string_memory_ptr",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "9502:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "9512:6:1",
                "type": ""
              }
            ],
            "src": "9460:99:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9661:73:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "9678:3:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "9683:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "9671:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9671:19:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "9671:19:1"
                },
                {
                  "nodeType": "YulAssignment",
                  "src": "9699:29:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "pos",
                        "nodeType": "YulIdentifier",
                        "src": "9718:3:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "9723:4:1",
                        "type": "",
                        "value": "0x20"
                      }
                    ],
                    "functionName": {
                      "name": "add",
                      "nodeType": "YulIdentifier",
                      "src": "9714:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9714:14:1"
                  },
                  "variableNames": [
                    {
                      "name": "updated_pos",
                      "nodeType": "YulIdentifier",
                      "src": "9699:11:1"
                    }
                  ]
                }
              ]
            },
            "name": "array_storeLengthForEncoding_t_string_memory_ptr_fromStack",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "pos",
                "nodeType": "YulTypedName",
                "src": "9633:3:1",
                "type": ""
              },
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "9638:6:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "updated_pos",
                "nodeType": "YulTypedName",
                "src": "9649:11:1",
                "type": ""
              }
            ],
            "src": "9565:169:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9785:51:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "9795:35:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "9824:5:1"
                      }
                    ],
                    "functionName": {
                      "name": "cleanup_t_uint160",
                      "nodeType": "YulIdentifier",
                      "src": "9806:17:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9806:24:1"
                  },
                  "variableNames": [
                    {
                      "name": "cleaned",
                      "nodeType": "YulIdentifier",
                      "src": "9795:7:1"
                    }
                  ]
                }
              ]
            },
            "name": "cleanup_t_address",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "9767:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "cleaned",
                "nodeType": "YulTypedName",
                "src": "9777:7:1",
                "type": ""
              }
            ],
            "src": "9740:96:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9884:48:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "9894:32:1",
                  "value": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "9919:5:1"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nodeType": "YulIdentifier",
                          "src": "9912:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "9912:13:1"
                      }
                    ],
                    "functionName": {
                      "name": "iszero",
                      "nodeType": "YulIdentifier",
                      "src": "9905:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "9905:21:1"
                  },
                  "variableNames": [
                    {
                      "name": "cleaned",
                      "nodeType": "YulIdentifier",
                      "src": "9894:7:1"
                    }
                  ]
                }
              ]
            },
            "name": "cleanup_t_bool",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "9866:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "cleaned",
                "nodeType": "YulTypedName",
                "src": "9876:7:1",
                "type": ""
              }
            ],
            "src": "9842:90:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "9983:81:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "9993:65:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "10008:5:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "10015:42:1",
                        "type": "",
                        "value": "0xffffffffffffffffffffffffffffffffffffffff"
                      }
                    ],
                    "functionName": {
                      "name": "and",
                      "nodeType": "YulIdentifier",
                      "src": "10004:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10004:54:1"
                  },
                  "variableNames": [
                    {
                      "name": "cleaned",
                      "nodeType": "YulIdentifier",
                      "src": "9993:7:1"
                    }
                  ]
                }
              ]
            },
            "name": "cleanup_t_uint160",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "9965:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "cleaned",
                "nodeType": "YulTypedName",
                "src": "9975:7:1",
                "type": ""
              }
            ],
            "src": "9938:126:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "10115:32:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "10125:16:1",
                  "value": {
                    "name": "value",
                    "nodeType": "YulIdentifier",
                    "src": "10136:5:1"
                  },
                  "variableNames": [
                    {
                      "name": "cleaned",
                      "nodeType": "YulIdentifier",
                      "src": "10125:7:1"
                    }
                  ]
                }
              ]
            },
            "name": "cleanup_t_uint256",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "10097:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "cleaned",
                "nodeType": "YulTypedName",
                "src": "10107:7:1",
                "type": ""
              }
            ],
            "src": "10070:77:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "10204:103:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "name": "dst",
                        "nodeType": "YulIdentifier",
                        "src": "10227:3:1"
                      },
                      {
                        "name": "src",
                        "nodeType": "YulIdentifier",
                        "src": "10232:3:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "10237:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "calldatacopy",
                      "nodeType": "YulIdentifier",
                      "src": "10214:12:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10214:30:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "10214:30:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "dst",
                            "nodeType": "YulIdentifier",
                            "src": "10285:3:1"
                          },
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "10290:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "10281:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "10281:16:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "10299:1:1",
                        "type": "",
                        "value": "0"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "10274:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10274:27:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "10274:27:1"
                }
              ]
            },
            "name": "copy_calldata_to_memory",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "src",
                "nodeType": "YulTypedName",
                "src": "10186:3:1",
                "type": ""
              },
              {
                "name": "dst",
                "nodeType": "YulTypedName",
                "src": "10191:3:1",
                "type": ""
              },
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "10196:6:1",
                "type": ""
              }
            ],
            "src": "10153:154:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "10362:258:1",
              "statements": [
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "10372:10:1",
                  "value": {
                    "kind": "number",
                    "nodeType": "YulLiteral",
                    "src": "10381:1:1",
                    "type": "",
                    "value": "0"
                  },
                  "variables": [
                    {
                      "name": "i",
                      "nodeType": "YulTypedName",
                      "src": "10376:1:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "10441:63:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "10466:3:1"
                                },
                                {
                                  "name": "i",
                                  "nodeType": "YulIdentifier",
                                  "src": "10471:1:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "10462:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "10462:11:1"
                            },
                            {
                              "arguments": [
                                {
                                  "arguments": [
                                    {
                                      "name": "src",
                                      "nodeType": "YulIdentifier",
                                      "src": "10485:3:1"
                                    },
                                    {
                                      "name": "i",
                                      "nodeType": "YulIdentifier",
                                      "src": "10490:1:1"
                                    }
                                  ],
                                  "functionName": {
                                    "name": "add",
                                    "nodeType": "YulIdentifier",
                                    "src": "10481:3:1"
                                  },
                                  "nodeType": "YulFunctionCall",
                                  "src": "10481:11:1"
                                }
                              ],
                              "functionName": {
                                "name": "mload",
                                "nodeType": "YulIdentifier",
                                "src": "10475:5:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "10475:18:1"
                            }
                          ],
                          "functionName": {
                            "name": "mstore",
                            "nodeType": "YulIdentifier",
                            "src": "10455:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "10455:39:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "10455:39:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "name": "i",
                        "nodeType": "YulIdentifier",
                        "src": "10402:1:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "10405:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "lt",
                      "nodeType": "YulIdentifier",
                      "src": "10399:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10399:13:1"
                  },
                  "nodeType": "YulForLoop",
                  "post": {
                    "nodeType": "YulBlock",
                    "src": "10413:19:1",
                    "statements": [
                      {
                        "nodeType": "YulAssignment",
                        "src": "10415:15:1",
                        "value": {
                          "arguments": [
                            {
                              "name": "i",
                              "nodeType": "YulIdentifier",
                              "src": "10424:1:1"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "10427:2:1",
                              "type": "",
                              "value": "32"
                            }
                          ],
                          "functionName": {
                            "name": "add",
                            "nodeType": "YulIdentifier",
                            "src": "10420:3:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "10420:10:1"
                        },
                        "variableNames": [
                          {
                            "name": "i",
                            "nodeType": "YulIdentifier",
                            "src": "10415:1:1"
                          }
                        ]
                      }
                    ]
                  },
                  "pre": {
                    "nodeType": "YulBlock",
                    "src": "10395:3:1",
                    "statements": []
                  },
                  "src": "10391:113:1"
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "10538:76:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "10588:3:1"
                                },
                                {
                                  "name": "length",
                                  "nodeType": "YulIdentifier",
                                  "src": "10593:6:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "10584:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "10584:16:1"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "10602:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "mstore",
                            "nodeType": "YulIdentifier",
                            "src": "10577:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "10577:27:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "10577:27:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "name": "i",
                        "nodeType": "YulIdentifier",
                        "src": "10519:1:1"
                      },
                      {
                        "name": "length",
                        "nodeType": "YulIdentifier",
                        "src": "10522:6:1"
                      }
                    ],
                    "functionName": {
                      "name": "gt",
                      "nodeType": "YulIdentifier",
                      "src": "10516:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10516:13:1"
                  },
                  "nodeType": "YulIf",
                  "src": "10513:2:1"
                }
              ]
            },
            "name": "copy_memory_to_memory",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "src",
                "nodeType": "YulTypedName",
                "src": "10344:3:1",
                "type": ""
              },
              {
                "name": "dst",
                "nodeType": "YulTypedName",
                "src": "10349:3:1",
                "type": ""
              },
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "10354:6:1",
                "type": ""
              }
            ],
            "src": "10313:307:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "10677:269:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "10687:22:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "data",
                        "nodeType": "YulIdentifier",
                        "src": "10701:4:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "10707:1:1",
                        "type": "",
                        "value": "2"
                      }
                    ],
                    "functionName": {
                      "name": "div",
                      "nodeType": "YulIdentifier",
                      "src": "10697:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10697:12:1"
                  },
                  "variableNames": [
                    {
                      "name": "length",
                      "nodeType": "YulIdentifier",
                      "src": "10687:6:1"
                    }
                  ]
                },
                {
                  "nodeType": "YulVariableDeclaration",
                  "src": "10718:38:1",
                  "value": {
                    "arguments": [
                      {
                        "name": "data",
                        "nodeType": "YulIdentifier",
                        "src": "10748:4:1"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "10754:1:1",
                        "type": "",
                        "value": "1"
                      }
                    ],
                    "functionName": {
                      "name": "and",
                      "nodeType": "YulIdentifier",
                      "src": "10744:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10744:12:1"
                  },
                  "variables": [
                    {
                      "name": "outOfPlaceEncoding",
                      "nodeType": "YulTypedName",
                      "src": "10722:18:1",
                      "type": ""
                    }
                  ]
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "10795:51:1",
                    "statements": [
                      {
                        "nodeType": "YulAssignment",
                        "src": "10809:27:1",
                        "value": {
                          "arguments": [
                            {
                              "name": "length",
                              "nodeType": "YulIdentifier",
                              "src": "10823:6:1"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "10831:4:1",
                              "type": "",
                              "value": "0x7f"
                            }
                          ],
                          "functionName": {
                            "name": "and",
                            "nodeType": "YulIdentifier",
                            "src": "10819:3:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "10819:17:1"
                        },
                        "variableNames": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "10809:6:1"
                          }
                        ]
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "name": "outOfPlaceEncoding",
                        "nodeType": "YulIdentifier",
                        "src": "10775:18:1"
                      }
                    ],
                    "functionName": {
                      "name": "iszero",
                      "nodeType": "YulIdentifier",
                      "src": "10768:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10768:26:1"
                  },
                  "nodeType": "YulIf",
                  "src": "10765:2:1"
                },
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "10898:42:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [],
                          "functionName": {
                            "name": "panic_error_0x22",
                            "nodeType": "YulIdentifier",
                            "src": "10912:16:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "10912:18:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "10912:18:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "name": "outOfPlaceEncoding",
                        "nodeType": "YulIdentifier",
                        "src": "10862:18:1"
                      },
                      {
                        "arguments": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "10885:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "10893:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "lt",
                          "nodeType": "YulIdentifier",
                          "src": "10882:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "10882:14:1"
                      }
                    ],
                    "functionName": {
                      "name": "eq",
                      "nodeType": "YulIdentifier",
                      "src": "10859:2:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10859:38:1"
                  },
                  "nodeType": "YulIf",
                  "src": "10856:2:1"
                }
              ]
            },
            "name": "extract_byte_array_length",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "data",
                "nodeType": "YulTypedName",
                "src": "10661:4:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "length",
                "nodeType": "YulTypedName",
                "src": "10670:6:1",
                "type": ""
              }
            ],
            "src": "10626:320:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "10980:152:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "10997:1:1",
                        "type": "",
                        "value": "0"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11000:77:1",
                        "type": "",
                        "value": "35408467139433450592217433187231851964531694900788300625387963629091585785856"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "10990:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "10990:88:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "10990:88:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11094:1:1",
                        "type": "",
                        "value": "4"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11097:4:1",
                        "type": "",
                        "value": "0x22"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "11087:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11087:15:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "11087:15:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11118:1:1",
                        "type": "",
                        "value": "0"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11121:4:1",
                        "type": "",
                        "value": "0x24"
                      }
                    ],
                    "functionName": {
                      "name": "revert",
                      "nodeType": "YulIdentifier",
                      "src": "11111:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11111:15:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "11111:15:1"
                }
              ]
            },
            "name": "panic_error_0x22",
            "nodeType": "YulFunctionDefinition",
            "src": "10952:180:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "11166:152:1",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11183:1:1",
                        "type": "",
                        "value": "0"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11186:77:1",
                        "type": "",
                        "value": "35408467139433450592217433187231851964531694900788300625387963629091585785856"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "11176:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11176:88:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "11176:88:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11280:1:1",
                        "type": "",
                        "value": "4"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11283:4:1",
                        "type": "",
                        "value": "0x41"
                      }
                    ],
                    "functionName": {
                      "name": "mstore",
                      "nodeType": "YulIdentifier",
                      "src": "11273:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11273:15:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "11273:15:1"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11304:1:1",
                        "type": "",
                        "value": "0"
                      },
                      {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "11307:4:1",
                        "type": "",
                        "value": "0x24"
                      }
                    ],
                    "functionName": {
                      "name": "revert",
                      "nodeType": "YulIdentifier",
                      "src": "11297:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11297:15:1"
                  },
                  "nodeType": "YulExpressionStatement",
                  "src": "11297:15:1"
                }
              ]
            },
            "name": "panic_error_0x41",
            "nodeType": "YulFunctionDefinition",
            "src": "11138:180:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "11372:54:1",
              "statements": [
                {
                  "nodeType": "YulAssignment",
                  "src": "11382:38:1",
                  "value": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "11400:5:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "11407:2:1",
                            "type": "",
                            "value": "31"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "11396:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "11396:14:1"
                      },
                      {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "11416:2:1",
                            "type": "",
                            "value": "31"
                          }
                        ],
                        "functionName": {
                          "name": "not",
                          "nodeType": "YulIdentifier",
                          "src": "11412:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "11412:7:1"
                      }
                    ],
                    "functionName": {
                      "name": "and",
                      "nodeType": "YulIdentifier",
                      "src": "11392:3:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11392:28:1"
                  },
                  "variableNames": [
                    {
                      "name": "result",
                      "nodeType": "YulIdentifier",
                      "src": "11382:6:1"
                    }
                  ]
                }
              ]
            },
            "name": "round_up_to_mul_of_32",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "11355:5:1",
                "type": ""
              }
            ],
            "returnVariables": [
              {
                "name": "result",
                "nodeType": "YulTypedName",
                "src": "11365:6:1",
                "type": ""
              }
            ],
            "src": "11324:102:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "11475:79:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "11532:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "11541:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "11544:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "11534:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "11534:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "11534:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "11498:5:1"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nodeType": "YulIdentifier",
                                "src": "11523:5:1"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_address",
                              "nodeType": "YulIdentifier",
                              "src": "11505:17:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "11505:24:1"
                          }
                        ],
                        "functionName": {
                          "name": "eq",
                          "nodeType": "YulIdentifier",
                          "src": "11495:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "11495:35:1"
                      }
                    ],
                    "functionName": {
                      "name": "iszero",
                      "nodeType": "YulIdentifier",
                      "src": "11488:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11488:43:1"
                  },
                  "nodeType": "YulIf",
                  "src": "11485:2:1"
                }
              ]
            },
            "name": "validator_revert_t_address",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "11468:5:1",
                "type": ""
              }
            ],
            "src": "11432:122:1"
          },
          {
            "body": {
              "nodeType": "YulBlock",
              "src": "11603:79:1",
              "statements": [
                {
                  "body": {
                    "nodeType": "YulBlock",
                    "src": "11660:16:1",
                    "statements": [
                      {
                        "expression": {
                          "arguments": [
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "11669:1:1",
                              "type": "",
                              "value": "0"
                            },
                            {
                              "kind": "number",
                              "nodeType": "YulLiteral",
                              "src": "11672:1:1",
                              "type": "",
                              "value": "0"
                            }
                          ],
                          "functionName": {
                            "name": "revert",
                            "nodeType": "YulIdentifier",
                            "src": "11662:6:1"
                          },
                          "nodeType": "YulFunctionCall",
                          "src": "11662:12:1"
                        },
                        "nodeType": "YulExpressionStatement",
                        "src": "11662:12:1"
                      }
                    ]
                  },
                  "condition": {
                    "arguments": [
                      {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "11626:5:1"
                          },
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nodeType": "YulIdentifier",
                                "src": "11651:5:1"
                              }
                            ],
                            "functionName": {
                              "name": "cleanup_t_uint256",
                              "nodeType": "YulIdentifier",
                              "src": "11633:17:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "11633:24:1"
                          }
                        ],
                        "functionName": {
                          "name": "eq",
                          "nodeType": "YulIdentifier",
                          "src": "11623:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "11623:35:1"
                      }
                    ],
                    "functionName": {
                      "name": "iszero",
                      "nodeType": "YulIdentifier",
                      "src": "11616:6:1"
                    },
                    "nodeType": "YulFunctionCall",
                    "src": "11616:43:1"
                  },
                  "nodeType": "YulIf",
                  "src": "11613:2:1"
                }
              ]
            },
            "name": "validator_revert_t_uint256",
            "nodeType": "YulFunctionDefinition",
            "parameters": [
              {
                "name": "value",
                "nodeType": "YulTypedName",
                "src": "11596:5:1",
                "type": ""
              }
            ],
            "src": "11560:122:1"
          }
        ]
      },
      "contents": "{\n\n    function abi_decode_available_length_t_string_memory_ptr(src, length, end) -> array {\n        array := allocateMemory(array_allocation_size_t_string_memory_ptr(length))\n        mstore(array, length)\n        let dst := add(array, 0x20)\n        if gt(add(src, length), end) { revert(0, 0) }\n        copy_calldata_to_memory(src, dst, length)\n    }\n\n    function abi_decode_t_address(offset, end) -> value {\n        value := calldataload(offset)\n        validator_revert_t_address(value)\n    }\n\n    // string\n    function abi_decode_t_string_memory_ptr(offset, end) -> array {\n        if iszero(slt(add(offset, 0x1f), end)) { revert(0, 0) }\n        let length := calldataload(offset)\n        array := abi_decode_available_length_t_string_memory_ptr(add(offset, 0x20), length, end)\n    }\n\n    function abi_decode_t_uint256(offset, end) -> value {\n        value := calldataload(offset)\n        validator_revert_t_uint256(value)\n    }\n\n    function abi_decode_tuple_t_address(headStart, dataEnd) -> value0 {\n        if slt(sub(dataEnd, headStart), 32) { revert(0, 0) }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_address(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_decode_tuple_t_string_memory_ptrt_string_memory_ptr(headStart, dataEnd) -> value0, value1 {\n        if slt(sub(dataEnd, headStart), 64) { revert(0, 0) }\n\n        {\n\n            let offset := calldataload(add(headStart, 0))\n            if gt(offset, 0xffffffffffffffff) { revert(0, 0) }\n\n            value0 := abi_decode_t_string_memory_ptr(add(headStart, offset), dataEnd)\n        }\n\n        {\n\n            let offset := calldataload(add(headStart, 32))\n            if gt(offset, 0xffffffffffffffff) { revert(0, 0) }\n\n            value1 := abi_decode_t_string_memory_ptr(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_decode_tuple_t_string_memory_ptrt_uint256t_string_memory_ptr(headStart, dataEnd) -> value0, value1, value2 {\n        if slt(sub(dataEnd, headStart), 96) { revert(0, 0) }\n\n        {\n\n            let offset := calldataload(add(headStart, 0))\n            if gt(offset, 0xffffffffffffffff) { revert(0, 0) }\n\n            value0 := abi_decode_t_string_memory_ptr(add(headStart, offset), dataEnd)\n        }\n\n        {\n\n            let offset := 32\n\n            value1 := abi_decode_t_uint256(add(headStart, offset), dataEnd)\n        }\n\n        {\n\n            let offset := calldataload(add(headStart, 64))\n            if gt(offset, 0xffffffffffffffff) { revert(0, 0) }\n\n            value2 := abi_decode_t_string_memory_ptr(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_decode_tuple_t_uint256(headStart, dataEnd) -> value0 {\n        if slt(sub(dataEnd, headStart), 32) { revert(0, 0) }\n\n        {\n\n            let offset := 0\n\n            value0 := abi_decode_t_uint256(add(headStart, offset), dataEnd)\n        }\n\n    }\n\n    function abi_encode_t_address_to_t_address_fromStack(value, pos) {\n        mstore(pos, cleanup_t_address(value))\n    }\n\n    function abi_encode_t_bool_to_t_bool_fromStack(value, pos) {\n        mstore(pos, cleanup_t_bool(value))\n    }\n\n    function abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value, pos) -> end {\n        let length := array_length_t_string_memory_ptr(value)\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, length)\n        copy_memory_to_memory(add(value, 0x20), pos, length)\n        end := add(pos, round_up_to_mul_of_32(length))\n    }\n\n    function abi_encode_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a_to_t_string_memory_ptr_fromStack(pos) -> end {\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, 20)\n\n        mstore(add(pos, 0), \"Name cannot be empty\")\n\n        end := add(pos, 32)\n    }\n\n    function abi_encode_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e_to_t_string_memory_ptr_fromStack(pos) -> end {\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, 22)\n\n        mstore(add(pos, 0), \"Student not registered\")\n\n        end := add(pos, 32)\n    }\n\n    function abi_encode_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998_to_t_string_memory_ptr_fromStack(pos) -> end {\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, 26)\n\n        mstore(add(pos, 0), \"Student already registered\")\n\n        end := add(pos, 32)\n    }\n\n    function abi_encode_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4_to_t_string_memory_ptr_fromStack(pos) -> end {\n        pos := array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, 34)\n\n        mstore(add(pos, 0), \"Roll number must be greater than\")\n\n        mstore(add(pos, 32), \" 0\")\n\n        end := add(pos, 64)\n    }\n\n    function abi_encode_t_uint256_to_t_uint256_fromStack(value, pos) {\n        mstore(pos, cleanup_t_uint256(value))\n    }\n\n    function abi_encode_tuple_t_address__to_t_address__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_address_to_t_address_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function abi_encode_tuple_t_bool__to_t_bool__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_bool_to_t_bool_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function abi_encode_tuple_t_string_memory_ptr__to_t_string_memory_ptr__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value0,  tail)\n\n    }\n\n    function abi_encode_tuple_t_string_memory_ptr_t_uint256__to_t_string_memory_ptr_t_uint256__fromStack_reversed(headStart , value1, value0) -> tail {\n        tail := add(headStart, 64)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value0,  tail)\n\n        abi_encode_t_uint256_to_t_uint256_fromStack(value1,  add(headStart, 32))\n\n    }\n\n    function abi_encode_tuple_t_string_memory_ptr_t_uint256_t_string_memory_ptr_t_bool__to_t_string_memory_ptr_t_uint256_t_string_memory_ptr_t_bool__fromStack_reversed(headStart , value3, value2, value1, value0) -> tail {\n        tail := add(headStart, 128)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value0,  tail)\n\n        abi_encode_t_uint256_to_t_uint256_fromStack(value1,  add(headStart, 32))\n\n        mstore(add(headStart, 64), sub(tail, headStart))\n        tail := abi_encode_t_string_memory_ptr_to_t_string_memory_ptr_fromStack(value2,  tail)\n\n        abi_encode_t_bool_to_t_bool_fromStack(value3,  add(headStart, 96))\n\n    }\n\n    function abi_encode_tuple_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a__to_t_string_memory_ptr__fromStack_reversed(headStart ) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a_to_t_string_memory_ptr_fromStack( tail)\n\n    }\n\n    function abi_encode_tuple_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e__to_t_string_memory_ptr__fromStack_reversed(headStart ) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e_to_t_string_memory_ptr_fromStack( tail)\n\n    }\n\n    function abi_encode_tuple_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998__to_t_string_memory_ptr__fromStack_reversed(headStart ) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998_to_t_string_memory_ptr_fromStack( tail)\n\n    }\n\n    function abi_encode_tuple_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4__to_t_string_memory_ptr__fromStack_reversed(headStart ) -> tail {\n        tail := add(headStart, 32)\n\n        mstore(add(headStart, 0), sub(tail, headStart))\n        tail := abi_encode_t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4_to_t_string_memory_ptr_fromStack( tail)\n\n    }\n\n    function abi_encode_tuple_t_uint256__to_t_uint256__fromStack_reversed(headStart , value0) -> tail {\n        tail := add(headStart, 32)\n\n        abi_encode_t_uint256_to_t_uint256_fromStack(value0,  add(headStart, 0))\n\n    }\n\n    function allocateMemory(size) -> memPtr {\n        memPtr := mload(64)\n        let newFreePtr := add(memPtr, size)\n        // protect against overflow\n        if or(gt(newFreePtr, 0xffffffffffffffff), lt(newFreePtr, memPtr)) { panic_error_0x41() }\n        mstore(64, newFreePtr)\n    }\n\n    function array_allocation_size_t_string_memory_ptr(length) -> size {\n        // Make sure we can allocate memory without overflow\n        if gt(length, 0xffffffffffffffff) { panic_error_0x41() }\n\n        // round up\n        size := and(add(length, 0x1f), not(0x1f))\n\n        // add length slot\n        size := add(size, 0x20)\n\n    }\n\n    function array_length_t_string_memory_ptr(value) -> length {\n\n        length := mload(value)\n\n    }\n\n    function array_storeLengthForEncoding_t_string_memory_ptr_fromStack(pos, length) -> updated_pos {\n        mstore(pos, length)\n        updated_pos := add(pos, 0x20)\n    }\n\n    function cleanup_t_address(value) -> cleaned {\n        cleaned := cleanup_t_uint160(value)\n    }\n\n    function cleanup_t_bool(value) -> cleaned {\n        cleaned := iszero(iszero(value))\n    }\n\n    function cleanup_t_uint160(value) -> cleaned {\n        cleaned := and(value, 0xffffffffffffffffffffffffffffffffffffffff)\n    }\n\n    function cleanup_t_uint256(value) -> cleaned {\n        cleaned := value\n    }\n\n    function copy_calldata_to_memory(src, dst, length) {\n        calldatacopy(dst, src, length)\n        // clear end\n        mstore(add(dst, length), 0)\n    }\n\n    function copy_memory_to_memory(src, dst, length) {\n        let i := 0\n        for { } lt(i, length) { i := add(i, 32) }\n        {\n            mstore(add(dst, i), mload(add(src, i)))\n        }\n        if gt(i, length)\n        {\n            // clear end\n            mstore(add(dst, length), 0)\n        }\n    }\n\n    function extract_byte_array_length(data) -> length {\n        length := div(data, 2)\n        let outOfPlaceEncoding := and(data, 1)\n        if iszero(outOfPlaceEncoding) {\n            length := and(length, 0x7f)\n        }\n\n        if eq(outOfPlaceEncoding, lt(length, 32)) {\n            panic_error_0x22()\n        }\n    }\n\n    function panic_error_0x22() {\n        mstore(0, 35408467139433450592217433187231851964531694900788300625387963629091585785856)\n        mstore(4, 0x22)\n        revert(0, 0x24)\n    }\n\n    function panic_error_0x41() {\n        mstore(0, 35408467139433450592217433187231851964531694900788300625387963629091585785856)\n        mstore(4, 0x41)\n        revert(0, 0x24)\n    }\n\n    function round_up_to_mul_of_32(value) -> result {\n        result := and(add(value, 31), not(31))\n    }\n\n    function validator_revert_t_address(value) {\n        if iszero(eq(value, cleanup_t_address(value))) { revert(0, 0) }\n    }\n\n    function validator_revert_t_uint256(value) {\n        if iszero(eq(value, cleanup_t_uint256(value))) { revert(0, 0) }\n    }\n\n}\n",
      "id": 1,
      "language": "Yul",
      "name": "#utility.yul"
    }
  ],
  "sourceMap": "60:2379:0:-:0;;;;;;;;;;;;;;;;;;;",
  "deployedSourceMap": "60:2379:0:-:0;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;2118:107;;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;1769:274;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;;;;;;;;;:::i;:::-;;;;;;;;708:542;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;315:43;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;;;;;;;;;:::i;:::-;;;;;;;;427:33;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;2291:145;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;;;;;;:::i;:::-;;;;;;;;1313:401;;;;;;;;;;;;;:::i;:::-;;:::i;:::-;;2118:107;2167:7;2194:16;:23;;;;2187:30;;2118:107;:::o;1769:274::-;1835:13;1850:7;1859:13;1874:4;1891:22;1916:8;:25;1925:15;1916:25;;;;;;;;;;;;;;;1891:50;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;1960:7;:12;;;1974:7;:18;;;1994:7;:18;;;2014:7;:20;;;1952:83;;;;;;;;;1769:274;;;;;:::o;708:542::-;829:8;:20;838:10;829:20;;;;;;;;;;;;;;;:33;;;;;;;;;;;;828:34;820:73;;;;;;;;;;;;:::i;:::-;;;;;;;;;934:1;918:5;912:19;:23;904:56;;;;;;;;;;;;:::i;:::-;;;;;;;;;993:1;979:11;:15;971:62;;;;;;;;;;;;:::i;:::-;;;;;;;;;1077:46;;;;;;;;1085:5;1077:46;;;;1092:11;1077:46;;;;1105:11;1077:46;;;;1118:4;1077:46;;;;;1054:8;:20;1063:10;1054:20;;;;;;;;;;;;;;;:69;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;1134:16;1156:10;1134:33;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;1211:10;1193:49;;;1223:5;1230:11;1193:49;;;;;;;:::i;:::-;;;;;;;;708:542;;;:::o;315:43::-;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::o;427:33::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::o;2291:145::-;2366:4;2390:8;:25;2399:15;2390:25;;;;;;;;;;;;;;;:38;;;;;;;;;;;;2383:45;;2291:145;;;:::o;1313:401::-;1410:8;:20;1419:10;1410:20;;;;;;;;;;;;;;;:33;;;;;;;;;;;;1402:68;;;;;;;;;;;;:::i;:::-;;;;;;;;;1511:1;1495:5;1489:19;:23;1481:56;;;;;;;;;;;;:::i;:::-;;;;;;;;;1586:5;1558:8;:20;1567:10;1558:20;;;;;;;;;;;;;;;:25;;:33;;;;;;;;;;;;:::i;:::-;;1636:11;1602:8;:20;1611:10;1602:20;;;;;;;;;;;;;;;:31;;:45;;;;;;;;;;;;:::i;:::-;;1688:10;1673:33;;;1700:5;1673:33;;;;;;:::i;:::-;;;;;;;;1313:401;;:::o;-1:-1:-1:-;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;;;:::o;:::-;;;;;;;;;;;;;;;;;;;;;:::o;7:344:1:-;;110:65;125:49;167:6;125:49;:::i;:::-;110:65;:::i;:::-;101:74;;198:6;191:5;184:21;236:4;229:5;225:16;274:3;265:6;260:3;256:16;253:25;250:2;;;291:1;288;281:12;250:2;304:41;338:6;333:3;328;304:41;:::i;:::-;91:260;;;;;;:::o;357:139::-;;441:6;428:20;419:29;;457:33;484:5;457:33;:::i;:::-;409:87;;;;:::o;516:273::-;;621:3;614:4;606:6;602:17;598:27;588:2;;639:1;636;629:12;588:2;679:6;666:20;704:79;779:3;771:6;764:4;756:6;752:17;704:79;:::i;:::-;695:88;;578:211;;;;;:::o;795:139::-;;879:6;866:20;857:29;;895:33;922:5;895:33;:::i;:::-;847:87;;;;:::o;940:262::-;;1048:2;1036:9;1027:7;1023:23;1019:32;1016:2;;;1064:1;1061;1054:12;1016:2;1107:1;1132:53;1177:7;1168:6;1157:9;1153:22;1132:53;:::i;:::-;1122:63;;1078:117;1006:196;;;;:::o;1208:633::-;;;1353:2;1341:9;1332:7;1328:23;1324:32;1321:2;;;1369:1;1366;1359:12;1321:2;1440:1;1429:9;1425:17;1412:31;1470:18;1462:6;1459:30;1456:2;;;1502:1;1499;1492:12;1456:2;1530:63;1585:7;1576:6;1565:9;1561:22;1530:63;:::i;:::-;1520:73;;1383:220;1670:2;1659:9;1655:18;1642:32;1701:18;1693:6;1690:30;1687:2;;;1733:1;1730;1723:12;1687:2;1761:63;1816:7;1807:6;1796:9;1792:22;1761:63;:::i;:::-;1751:73;;1613:221;1311:530;;;;;:::o;1847:778::-;;;;2009:2;1997:9;1988:7;1984:23;1980:32;1977:2;;;2025:1;2022;2015:12;1977:2;2096:1;2085:9;2081:17;2068:31;2126:18;2118:6;2115:30;2112:2;;;2158:1;2155;2148:12;2112:2;2186:63;2241:7;2232:6;2221:9;2217:22;2186:63;:::i;:::-;2176:73;;2039:220;2298:2;2324:53;2369:7;2360:6;2349:9;2345:22;2324:53;:::i;:::-;2314:63;;2269:118;2454:2;2443:9;2439:18;2426:32;2485:18;2477:6;2474:30;2471:2;;;2517:1;2514;2507:12;2471:2;2545:63;2600:7;2591:6;2580:9;2576:22;2545:63;:::i;:::-;2535:73;;2397:221;1967:658;;;;;:::o;2631:262::-;;2739:2;2727:9;2718:7;2714:23;2710:32;2707:2;;;2755:1;2752;2745:12;2707:2;2798:1;2823:53;2868:7;2859:6;2848:9;2844:22;2823:53;:::i;:::-;2813:63;;2769:117;2697:196;;;;:::o;2899:118::-;2986:24;3004:5;2986:24;:::i;:::-;2981:3;2974:37;2964:53;;:::o;3023:109::-;3104:21;3119:5;3104:21;:::i;:::-;3099:3;3092:34;3082:50;;:::o;3138:364::-;;3254:39;3287:5;3254:39;:::i;:::-;3309:71;3373:6;3368:3;3309:71;:::i;:::-;3302:78;;3389:52;3434:6;3429:3;3422:4;3415:5;3411:16;3389:52;:::i;:::-;3466:29;3488:6;3466:29;:::i;:::-;3461:3;3457:39;3450:46;;3230:272;;;;;:::o;3508:318::-;;3671:67;3735:2;3730:3;3671:67;:::i;:::-;3664:74;;3768:22;3764:1;3759:3;3755:11;3748:43;3817:2;3812:3;3808:12;3801:19;;3654:172;;;:::o;3832:320::-;;3995:67;4059:2;4054:3;3995:67;:::i;:::-;3988:74;;4092:24;4088:1;4083:3;4079:11;4072:45;4143:2;4138:3;4134:12;4127:19;;3978:174;;;:::o;4158:324::-;;4321:67;4385:2;4380:3;4321:67;:::i;:::-;4314:74;;4418:28;4414:1;4409:3;4405:11;4398:49;4473:2;4468:3;4464:12;4457:19;;4304:178;;;:::o;4488:366::-;;4651:67;4715:2;4710:3;4651:67;:::i;:::-;4644:74;;4748:34;4744:1;4739:3;4735:11;4728:55;4814:4;4809:2;4804:3;4800:12;4793:26;4845:2;4840:3;4836:12;4829:19;;4634:220;;;:::o;4860:118::-;4947:24;4965:5;4947:24;:::i;:::-;4942:3;4935:37;4925:53;;:::o;4984:222::-;;5115:2;5104:9;5100:18;5092:26;;5128:71;5196:1;5185:9;5181:17;5172:6;5128:71;:::i;:::-;5082:124;;;;:::o;5212:210::-;;5337:2;5326:9;5322:18;5314:26;;5350:65;5412:1;5401:9;5397:17;5388:6;5350:65;:::i;:::-;5304:118;;;;:::o;5428:313::-;;5579:2;5568:9;5564:18;5556:26;;5628:9;5622:4;5618:20;5614:1;5603:9;5599:17;5592:47;5656:78;5729:4;5720:6;5656:78;:::i;:::-;5648:86;;5546:195;;;;:::o;5747:423::-;;5926:2;5915:9;5911:18;5903:26;;5975:9;5969:4;5965:20;5961:1;5950:9;5946:17;5939:47;6003:78;6076:4;6067:6;6003:78;:::i;:::-;5995:86;;6091:72;6159:2;6148:9;6144:18;6135:6;6091:72;:::i;:::-;5893:277;;;;;:::o;6176:723::-;;6425:3;6414:9;6410:19;6402:27;;6475:9;6469:4;6465:20;6461:1;6450:9;6446:17;6439:47;6503:78;6576:4;6567:6;6503:78;:::i;:::-;6495:86;;6591:72;6659:2;6648:9;6644:18;6635:6;6591:72;:::i;:::-;6710:9;6704:4;6700:20;6695:2;6684:9;6680:18;6673:48;6738:78;6811:4;6802:6;6738:78;:::i;:::-;6730:86;;6826:66;6888:2;6877:9;6873:18;6864:6;6826:66;:::i;:::-;6392:507;;;;;;;:::o;6905:419::-;;7109:2;7098:9;7094:18;7086:26;;7158:9;7152:4;7148:20;7144:1;7133:9;7129:17;7122:47;7186:131;7312:4;7186:131;:::i;:::-;7178:139;;7076:248;;;:::o;7330:419::-;;7534:2;7523:9;7519:18;7511:26;;7583:9;7577:4;7573:20;7569:1;7558:9;7554:17;7547:47;7611:131;7737:4;7611:131;:::i;:::-;7603:139;;7501:248;;;:::o;7755:419::-;;7959:2;7948:9;7944:18;7936:26;;8008:9;8002:4;7998:20;7994:1;7983:9;7979:17;7972:47;8036:131;8162:4;8036:131;:::i;:::-;8028:139;;7926:248;;;:::o;8180:419::-;;8384:2;8373:9;8369:18;8361:26;;8433:9;8427:4;8423:20;8419:1;8408:9;8404:17;8397:47;8461:131;8587:4;8461:131;:::i;:::-;8453:139;;8351:248;;;:::o;8605:222::-;;8736:2;8725:9;8721:18;8713:26;;8749:71;8817:1;8806:9;8802:17;8793:6;8749:71;:::i;:::-;8703:124;;;;:::o;8833:283::-;;8899:2;8893:9;8883:19;;8941:4;8933:6;8929:17;9048:6;9036:10;9033:22;9012:18;9000:10;8997:34;8994:62;8991:2;;;9059:18;;:::i;:::-;8991:2;9099:10;9095:2;9088:22;8873:243;;;;:::o;9122:332::-;;9274:18;9266:6;9263:30;9260:2;;;9296:18;;:::i;:::-;9260:2;9381:4;9377:9;9370:4;9362:6;9358:17;9354:33;9346:41;;9442:4;9436;9432:15;9424:23;;9189:265;;;:::o;9460:99::-;;9546:5;9540:12;9530:22;;9519:40;;;:::o;9565:169::-;;9683:6;9678:3;9671:19;9723:4;9718:3;9714:14;9699:29;;9661:73;;;;:::o;9740:96::-;;9806:24;9824:5;9806:24;:::i;:::-;9795:35;;9785:51;;;:::o;9842:90::-;;9919:5;9912:13;9905:21;9894:32;;9884:48;;;:::o;9938:126::-;;10015:42;10008:5;10004:54;9993:65;;9983:81;;;:::o;10070:77::-;;10136:5;10125:16;;10115:32;;;:::o;10153:154::-;10237:6;10232:3;10227;10214:30;10299:1;10290:6;10285:3;10281:16;10274:27;10204:103;;;:::o;10313:307::-;10381:1;10391:113;10405:6;10402:1;10399:13;10391:113;;;10490:1;10485:3;10481:11;10475:18;10471:1;10466:3;10462:11;10455:39;10427:2;10424:1;10420:10;10415:15;;10391:113;;;10522:6;10519:1;10516:13;10513:2;;;10602:1;10593:6;10588:3;10584:16;10577:27;10513:2;10362:258;;;;:::o;10626:320::-;;10707:1;10701:4;10697:12;10687:22;;10754:1;10748:4;10744:12;10775:18;10765:2;;10831:4;10823:6;10819:17;10809:27;;10765:2;10893;10885:6;10882:14;10862:18;10859:38;10856:2;;;10912:18;;:::i;:::-;10856:2;10677:269;;;;:::o;10952:180::-;11000:77;10997:1;10990:88;11097:4;11094:1;11087:15;11121:4;11118:1;11111:15;11138:180;11186:77;11183:1;11176:88;11283:4;11280:1;11273:15;11307:4;11304:1;11297:15;11324:102;;11416:2;11412:7;11407:2;11400:5;11396:14;11392:28;11382:38;;11372:54;;;:::o;11432:122::-;11505:24;11523:5;11505:24;:::i;:::-;11498:5;11495:35;11485:2;;11544:1;11541;11534:12;11485:2;11475:79;:::o;11560:122::-;11633:24;11651:5;11633:24;:::i;:::-;11626:5;11623:35;11613:2;;11672:1;11669;11662:12;11613:2;11603:79;:::o",
  "source": "// SPDX-License-Identifier: MIT\r\npragma solidity ^0.8.0;\r\n\r\ncontract StudentRegistry {\r\n    // Structure to store student information\r\n    struct Student {\r\n        string name;\r\n        uint256 rollNumber;\r\n        string department;\r\n        bool isRegistered;\r\n    }\r\n    \r\n    // Mapping to store students\r\n    mapping(address => Student) public students;\r\n    \r\n    // Array to keep track of all registered addresses\r\n    address[] public studentAddresses;\r\n    \r\n    // Events\r\n    event StudentRegistered(address indexed studentAddress, string name, uint256 rollNumber);\r\n    event StudentUpdated(address indexed studentAddress, string name);\r\n    \r\n    // Write function: Register a new student\r\n    function registerStudent(string memory _name, uint256 _rollNumber, string memory _department) public {\r\n        require(!students[msg.sender].isRegistered, \"Student already registered\");\r\n        require(bytes(_name).length > 0, \"Name cannot be empty\");\r\n        require(_rollNumber > 0, \"Roll number must be greater than 0\");\r\n        \r\n        students[msg.sender] = Student(_name, _rollNumber, _department, true);\r\n        studentAddresses.push(msg.sender);\r\n        \r\n        emit StudentRegistered(msg.sender, _name, _rollNumber);\r\n    }\r\n    \r\n    // Write function: Update student information\r\n    function updateStudent(string memory _name, string memory _department) public {\r\n        require(students[msg.sender].isRegistered, \"Student not registered\");\r\n        require(bytes(_name).length > 0, \"Name cannot be empty\");\r\n        \r\n        students[msg.sender].name = _name;\r\n        students[msg.sender].department = _department;\r\n        \r\n        emit StudentUpdated(msg.sender, _name);\r\n    }\r\n    \r\n    // Read function: Get student details\r\n    function getStudent(address _studentAddress) public view returns (string memory, uint256, string memory, bool) {\r\n        Student memory student = students[_studentAddress];\r\n        return (student.name, student.rollNumber, student.department, student.isRegistered);\r\n    }\r\n    \r\n    // Read function: Get total number of registered students\r\n    function getTotalStudents() public view returns (uint256) {\r\n        return studentAddresses.length;\r\n    }\r\n    \r\n    // Read function: Check if address is registered\r\n    function isStudentRegistered(address _studentAddress) public view returns (bool) {\r\n        return students[_studentAddress].isRegistered;\r\n    }\r\n}",
  "sourcePath": "C:\\Users\\Taha Haider\\Desktop\\BlockchainAssignment3\\contracts\\StudentRegistry.sol",
  "ast": {
    "absolutePath": "project:/contracts/StudentRegistry.sol",
    "exportedSymbols": {
      "StudentRegistry": [
        200
      ]
    },
    "id": 201,
    "license": "MIT",
    "nodeType": "SourceUnit",
    "nodes": [
      {
        "id": 1,
        "literals": [
          "solidity",
          "^",
          "0.8",
          ".0"
        ],
        "nodeType": "PragmaDirective",
        "src": "33:23:0"
      },
      {
        "abstract": false,
        "baseContracts": [],
        "contractDependencies": [],
        "contractKind": "contract",
        "fullyImplemented": true,
        "id": 200,
        "linearizedBaseContracts": [
          200
        ],
        "name": "StudentRegistry",
        "nodeType": "ContractDefinition",
        "nodes": [
          {
            "canonicalName": "StudentRegistry.Student",
            "id": 10,
            "members": [
              {
                "constant": false,
                "id": 3,
                "mutability": "mutable",
                "name": "name",
                "nodeType": "VariableDeclaration",
                "scope": 10,
                "src": "165:11:0",
                "stateVariable": false,
                "storageLocation": "default",
                "typeDescriptions": {
                  "typeIdentifier": "t_string_storage_ptr",
                  "typeString": "string"
                },
                "typeName": {
                  "id": 2,
                  "name": "string",
                  "nodeType": "ElementaryTypeName",
                  "src": "165:6:0",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_storage_ptr",
                    "typeString": "string"
                  }
                },
                "visibility": "internal"
              },
              {
                "constant": false,
                "id": 5,
                "mutability": "mutable",
                "name": "rollNumber",
                "nodeType": "VariableDeclaration",
                "scope": 10,
                "src": "187:18:0",
                "stateVariable": false,
                "storageLocation": "default",
                "typeDescriptions": {
                  "typeIdentifier": "t_uint256",
                  "typeString": "uint256"
                },
                "typeName": {
                  "id": 4,
                  "name": "uint256",
                  "nodeType": "ElementaryTypeName",
                  "src": "187:7:0",
                  "typeDescriptions": {
                    "typeIdentifier": "t_uint256",
                    "typeString": "uint256"
                  }
                },
                "visibility": "internal"
              },
              {
                "constant": false,
                "id": 7,
                "mutability": "mutable",
                "name": "department",
                "nodeType": "VariableDeclaration",
                "scope": 10,
                "src": "216:17:0",
                "stateVariable": false,
                "storageLocation": "default",
                "typeDescriptions": {
                  "typeIdentifier": "t_string_storage_ptr",
                  "typeString": "string"
                },
                "typeName": {
                  "id": 6,
                  "name": "string",
                  "nodeType": "ElementaryTypeName",
                  "src": "216:6:0",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_storage_ptr",
                    "typeString": "string"
                  }
                },
                "visibility": "internal"
              },
              {
                "constant": false,
                "id": 9,
                "mutability": "mutable",
                "name": "isRegistered",
                "nodeType": "VariableDeclaration",
                "scope": 10,
                "src": "244:17:0",
                "stateVariable": false,
                "storageLocation": "default",
                "typeDescriptions": {
                  "typeIdentifier": "t_bool",
                  "typeString": "bool"
                },
                "typeName": {
                  "id": 8,
                  "name": "bool",
                  "nodeType": "ElementaryTypeName",
                  "src": "244:4:0",
                  "typeDescriptions": {
                    "typeIdentifier": "t_bool",
                    "typeString": "bool"
                  }
                },
                "visibility": "internal"
              }
            ],
            "name": "Student",
            "nodeType": "StructDefinition",
            "scope": 200,
            "src": "139:130:0",
            "visibility": "public"
          },
          {
            "constant": false,
            "functionSelector": "a6c807a9",
            "id": 15,
            "mutability": "mutable",
            "name": "students",
            "nodeType": "VariableDeclaration",
            "scope": 200,
            "src": "315:43:0",
            "stateVariable": true,
            "storageLocation": "default",
            "typeDescriptions": {
              "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
              "typeString": "mapping(address => struct StudentRegistry.Student)"
            },
            "typeName": {
              "id": 14,
              "keyType": {
                "id": 11,
                "name": "address",
                "nodeType": "ElementaryTypeName",
                "src": "323:7:0",
                "typeDescriptions": {
                  "typeIdentifier": "t_address",
                  "typeString": "address"
                }
              },
              "nodeType": "Mapping",
              "src": "315:27:0",
              "typeDescriptions": {
                "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                "typeString": "mapping(address => struct StudentRegistry.Student)"
              },
              "valueType": {
                "id": 13,
                "nodeType": "UserDefinedTypeName",
                "pathNode": {
                  "id": 12,
                  "name": "Student",
                  "nodeType": "IdentifierPath",
                  "referencedDeclaration": 10,
                  "src": "334:7:0"
                },
                "referencedDeclaration": 10,
                "src": "334:7:0",
                "typeDescriptions": {
                  "typeIdentifier": "t_struct$_Student_$10_storage_ptr",
                  "typeString": "struct StudentRegistry.Student"
                }
              }
            },
            "visibility": "public"
          },
          {
            "constant": false,
            "functionSelector": "b5ab682d",
            "id": 18,
            "mutability": "mutable",
            "name": "studentAddresses",
            "nodeType": "VariableDeclaration",
            "scope": 200,
            "src": "427:33:0",
            "stateVariable": true,
            "storageLocation": "default",
            "typeDescriptions": {
              "typeIdentifier": "t_array$_t_address_$dyn_storage",
              "typeString": "address[]"
            },
            "typeName": {
              "baseType": {
                "id": 16,
                "name": "address",
                "nodeType": "ElementaryTypeName",
                "src": "427:7:0",
                "stateMutability": "nonpayable",
                "typeDescriptions": {
                  "typeIdentifier": "t_address",
                  "typeString": "address"
                }
              },
              "id": 17,
              "nodeType": "ArrayTypeName",
              "src": "427:9:0",
              "typeDescriptions": {
                "typeIdentifier": "t_array$_t_address_$dyn_storage_ptr",
                "typeString": "address[]"
              }
            },
            "visibility": "public"
          },
          {
            "anonymous": false,
            "id": 26,
            "name": "StudentRegistered",
            "nodeType": "EventDefinition",
            "parameters": {
              "id": 25,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 20,
                  "indexed": true,
                  "mutability": "mutable",
                  "name": "studentAddress",
                  "nodeType": "VariableDeclaration",
                  "scope": 26,
                  "src": "512:30:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_address",
                    "typeString": "address"
                  },
                  "typeName": {
                    "id": 19,
                    "name": "address",
                    "nodeType": "ElementaryTypeName",
                    "src": "512:7:0",
                    "stateMutability": "nonpayable",
                    "typeDescriptions": {
                      "typeIdentifier": "t_address",
                      "typeString": "address"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 22,
                  "indexed": false,
                  "mutability": "mutable",
                  "name": "name",
                  "nodeType": "VariableDeclaration",
                  "scope": 26,
                  "src": "544:11:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 21,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "544:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 24,
                  "indexed": false,
                  "mutability": "mutable",
                  "name": "rollNumber",
                  "nodeType": "VariableDeclaration",
                  "scope": 26,
                  "src": "557:18:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_uint256",
                    "typeString": "uint256"
                  },
                  "typeName": {
                    "id": 23,
                    "name": "uint256",
                    "nodeType": "ElementaryTypeName",
                    "src": "557:7:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_uint256",
                      "typeString": "uint256"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "511:65:0"
            },
            "src": "488:89:0"
          },
          {
            "anonymous": false,
            "id": 32,
            "name": "StudentUpdated",
            "nodeType": "EventDefinition",
            "parameters": {
              "id": 31,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 28,
                  "indexed": true,
                  "mutability": "mutable",
                  "name": "studentAddress",
                  "nodeType": "VariableDeclaration",
                  "scope": 32,
                  "src": "604:30:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_address",
                    "typeString": "address"
                  },
                  "typeName": {
                    "id": 27,
                    "name": "address",
                    "nodeType": "ElementaryTypeName",
                    "src": "604:7:0",
                    "stateMutability": "nonpayable",
                    "typeDescriptions": {
                      "typeIdentifier": "t_address",
                      "typeString": "address"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 30,
                  "indexed": false,
                  "mutability": "mutable",
                  "name": "name",
                  "nodeType": "VariableDeclaration",
                  "scope": 32,
                  "src": "636:11:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 29,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "636:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "603:45:0"
            },
            "src": "583:66:0"
          },
          {
            "body": {
              "id": 95,
              "nodeType": "Block",
              "src": "809:441:0",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "id": 47,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "nodeType": "UnaryOperation",
                        "operator": "!",
                        "prefix": true,
                        "src": "828:34:0",
                        "subExpression": {
                          "expression": {
                            "baseExpression": {
                              "id": 42,
                              "name": "students",
                              "nodeType": "Identifier",
                              "overloadedDeclarations": [],
                              "referencedDeclaration": 15,
                              "src": "829:8:0",
                              "typeDescriptions": {
                                "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                                "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                              }
                            },
                            "id": 45,
                            "indexExpression": {
                              "expression": {
                                "id": 43,
                                "name": "msg",
                                "nodeType": "Identifier",
                                "overloadedDeclarations": [],
                                "referencedDeclaration": 4294967281,
                                "src": "838:3:0",
                                "typeDescriptions": {
                                  "typeIdentifier": "t_magic_message",
                                  "typeString": "msg"
                                }
                              },
                              "id": 44,
                              "isConstant": false,
                              "isLValue": false,
                              "isPure": false,
                              "lValueRequested": false,
                              "memberName": "sender",
                              "nodeType": "MemberAccess",
                              "src": "838:10:0",
                              "typeDescriptions": {
                                "typeIdentifier": "t_address",
                                "typeString": "address"
                              }
                            },
                            "isConstant": false,
                            "isLValue": true,
                            "isPure": false,
                            "lValueRequested": false,
                            "nodeType": "IndexAccess",
                            "src": "829:20:0",
                            "typeDescriptions": {
                              "typeIdentifier": "t_struct$_Student_$10_storage",
                              "typeString": "struct StudentRegistry.Student storage ref"
                            }
                          },
                          "id": 46,
                          "isConstant": false,
                          "isLValue": true,
                          "isPure": false,
                          "lValueRequested": false,
                          "memberName": "isRegistered",
                          "nodeType": "MemberAccess",
                          "referencedDeclaration": 9,
                          "src": "829:33:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_bool",
                            "typeString": "bool"
                          }
                        },
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      },
                      {
                        "hexValue": "53747564656e7420616c72656164792072656769737465726564",
                        "id": 48,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": true,
                        "kind": "string",
                        "lValueRequested": false,
                        "nodeType": "Literal",
                        "src": "864:28:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998",
                          "typeString": "literal_string \"Student already registered\""
                        },
                        "value": "Student already registered"
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        },
                        {
                          "typeIdentifier": "t_stringliteral_a2541e21127ec7a4f2cc1c2a1ad5fcf9ab113d288a2593cc71c55e7c4b468998",
                          "typeString": "literal_string \"Student already registered\""
                        }
                      ],
                      "id": 41,
                      "name": "require",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [
                        4294967278,
                        4294967278
                      ],
                      "referencedDeclaration": 4294967278,
                      "src": "820:7:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_require_pure$_t_bool_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (bool,string memory) pure"
                      }
                    },
                    "id": 49,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "820:73:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 50,
                  "nodeType": "ExpressionStatement",
                  "src": "820:73:0"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "commonType": {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        },
                        "id": 58,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "leftExpression": {
                          "expression": {
                            "arguments": [
                              {
                                "id": 54,
                                "name": "_name",
                                "nodeType": "Identifier",
                                "overloadedDeclarations": [],
                                "referencedDeclaration": 34,
                                "src": "918:5:0",
                                "typeDescriptions": {
                                  "typeIdentifier": "t_string_memory_ptr",
                                  "typeString": "string memory"
                                }
                              }
                            ],
                            "expression": {
                              "argumentTypes": [
                                {
                                  "typeIdentifier": "t_string_memory_ptr",
                                  "typeString": "string memory"
                                }
                              ],
                              "id": 53,
                              "isConstant": false,
                              "isLValue": false,
                              "isPure": true,
                              "lValueRequested": false,
                              "nodeType": "ElementaryTypeNameExpression",
                              "src": "912:5:0",
                              "typeDescriptions": {
                                "typeIdentifier": "t_type$_t_bytes_storage_ptr_$",
                                "typeString": "type(bytes storage pointer)"
                              },
                              "typeName": {
                                "id": 52,
                                "name": "bytes",
                                "nodeType": "ElementaryTypeName",
                                "src": "912:5:0",
                                "typeDescriptions": {}
                              }
                            },
                            "id": 55,
                            "isConstant": false,
                            "isLValue": false,
                            "isPure": false,
                            "kind": "typeConversion",
                            "lValueRequested": false,
                            "names": [],
                            "nodeType": "FunctionCall",
                            "src": "912:12:0",
                            "tryCall": false,
                            "typeDescriptions": {
                              "typeIdentifier": "t_bytes_memory_ptr",
                              "typeString": "bytes memory"
                            }
                          },
                          "id": 56,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": false,
                          "lValueRequested": false,
                          "memberName": "length",
                          "nodeType": "MemberAccess",
                          "src": "912:19:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_uint256",
                            "typeString": "uint256"
                          }
                        },
                        "nodeType": "BinaryOperation",
                        "operator": ">",
                        "rightExpression": {
                          "hexValue": "30",
                          "id": 57,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": true,
                          "kind": "number",
                          "lValueRequested": false,
                          "nodeType": "Literal",
                          "src": "934:1:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_rational_0_by_1",
                            "typeString": "int_const 0"
                          },
                          "value": "0"
                        },
                        "src": "912:23:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      },
                      {
                        "hexValue": "4e616d652063616e6e6f7420626520656d707479",
                        "id": 59,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": true,
                        "kind": "string",
                        "lValueRequested": false,
                        "nodeType": "Literal",
                        "src": "937:22:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a",
                          "typeString": "literal_string \"Name cannot be empty\""
                        },
                        "value": "Name cannot be empty"
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        },
                        {
                          "typeIdentifier": "t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a",
                          "typeString": "literal_string \"Name cannot be empty\""
                        }
                      ],
                      "id": 51,
                      "name": "require",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [
                        4294967278,
                        4294967278
                      ],
                      "referencedDeclaration": 4294967278,
                      "src": "904:7:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_require_pure$_t_bool_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (bool,string memory) pure"
                      }
                    },
                    "id": 60,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "904:56:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 61,
                  "nodeType": "ExpressionStatement",
                  "src": "904:56:0"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "commonType": {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        },
                        "id": 65,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "leftExpression": {
                          "id": 63,
                          "name": "_rollNumber",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 36,
                          "src": "979:11:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_uint256",
                            "typeString": "uint256"
                          }
                        },
                        "nodeType": "BinaryOperation",
                        "operator": ">",
                        "rightExpression": {
                          "hexValue": "30",
                          "id": 64,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": true,
                          "kind": "number",
                          "lValueRequested": false,
                          "nodeType": "Literal",
                          "src": "993:1:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_rational_0_by_1",
                            "typeString": "int_const 0"
                          },
                          "value": "0"
                        },
                        "src": "979:15:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      },
                      {
                        "hexValue": "526f6c6c206e756d626572206d7573742062652067726561746572207468616e2030",
                        "id": 66,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": true,
                        "kind": "string",
                        "lValueRequested": false,
                        "nodeType": "Literal",
                        "src": "996:36:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4",
                          "typeString": "literal_string \"Roll number must be greater than 0\""
                        },
                        "value": "Roll number must be greater than 0"
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        },
                        {
                          "typeIdentifier": "t_stringliteral_df050da9b1c3e389834e85185398aed3781f7572167f990ee1e09710539f5da4",
                          "typeString": "literal_string \"Roll number must be greater than 0\""
                        }
                      ],
                      "id": 62,
                      "name": "require",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [
                        4294967278,
                        4294967278
                      ],
                      "referencedDeclaration": 4294967278,
                      "src": "971:7:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_require_pure$_t_bool_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (bool,string memory) pure"
                      }
                    },
                    "id": 67,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "971:62:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 68,
                  "nodeType": "ExpressionStatement",
                  "src": "971:62:0"
                },
                {
                  "expression": {
                    "id": 79,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "lValueRequested": false,
                    "leftHandSide": {
                      "baseExpression": {
                        "id": 69,
                        "name": "students",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 15,
                        "src": "1054:8:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                          "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                        }
                      },
                      "id": 72,
                      "indexExpression": {
                        "expression": {
                          "id": 70,
                          "name": "msg",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 4294967281,
                          "src": "1063:3:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_magic_message",
                            "typeString": "msg"
                          }
                        },
                        "id": 71,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "sender",
                        "nodeType": "MemberAccess",
                        "src": "1063:10:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      },
                      "isConstant": false,
                      "isLValue": true,
                      "isPure": false,
                      "lValueRequested": true,
                      "nodeType": "IndexAccess",
                      "src": "1054:20:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_struct$_Student_$10_storage",
                        "typeString": "struct StudentRegistry.Student storage ref"
                      }
                    },
                    "nodeType": "Assignment",
                    "operator": "=",
                    "rightHandSide": {
                      "arguments": [
                        {
                          "id": 74,
                          "name": "_name",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 34,
                          "src": "1085:5:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_string_memory_ptr",
                            "typeString": "string memory"
                          }
                        },
                        {
                          "id": 75,
                          "name": "_rollNumber",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 36,
                          "src": "1092:11:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_uint256",
                            "typeString": "uint256"
                          }
                        },
                        {
                          "id": 76,
                          "name": "_department",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 38,
                          "src": "1105:11:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_string_memory_ptr",
                            "typeString": "string memory"
                          }
                        },
                        {
                          "hexValue": "74727565",
                          "id": 77,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": true,
                          "kind": "bool",
                          "lValueRequested": false,
                          "nodeType": "Literal",
                          "src": "1118:4:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_bool",
                            "typeString": "bool"
                          },
                          "value": "true"
                        }
                      ],
                      "expression": {
                        "argumentTypes": [
                          {
                            "typeIdentifier": "t_string_memory_ptr",
                            "typeString": "string memory"
                          },
                          {
                            "typeIdentifier": "t_uint256",
                            "typeString": "uint256"
                          },
                          {
                            "typeIdentifier": "t_string_memory_ptr",
                            "typeString": "string memory"
                          },
                          {
                            "typeIdentifier": "t_bool",
                            "typeString": "bool"
                          }
                        ],
                        "id": 73,
                        "name": "Student",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 10,
                        "src": "1077:7:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_type$_t_struct$_Student_$10_storage_ptr_$",
                          "typeString": "type(struct StudentRegistry.Student storage pointer)"
                        }
                      },
                      "id": 78,
                      "isConstant": false,
                      "isLValue": false,
                      "isPure": false,
                      "kind": "structConstructorCall",
                      "lValueRequested": false,
                      "names": [],
                      "nodeType": "FunctionCall",
                      "src": "1077:46:0",
                      "tryCall": false,
                      "typeDescriptions": {
                        "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                        "typeString": "struct StudentRegistry.Student memory"
                      }
                    },
                    "src": "1054:69:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_struct$_Student_$10_storage",
                      "typeString": "struct StudentRegistry.Student storage ref"
                    }
                  },
                  "id": 80,
                  "nodeType": "ExpressionStatement",
                  "src": "1054:69:0"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "expression": {
                          "id": 84,
                          "name": "msg",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 4294967281,
                          "src": "1156:3:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_magic_message",
                            "typeString": "msg"
                          }
                        },
                        "id": 85,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "sender",
                        "nodeType": "MemberAccess",
                        "src": "1156:10:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      ],
                      "expression": {
                        "id": 81,
                        "name": "studentAddresses",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 18,
                        "src": "1134:16:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_array$_t_address_$dyn_storage",
                          "typeString": "address[] storage ref"
                        }
                      },
                      "id": 83,
                      "isConstant": false,
                      "isLValue": false,
                      "isPure": false,
                      "lValueRequested": false,
                      "memberName": "push",
                      "nodeType": "MemberAccess",
                      "src": "1134:21:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_arraypush_nonpayable$_t_address_$returns$__$",
                        "typeString": "function (address)"
                      }
                    },
                    "id": 86,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "1134:33:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 87,
                  "nodeType": "ExpressionStatement",
                  "src": "1134:33:0"
                },
                {
                  "eventCall": {
                    "arguments": [
                      {
                        "expression": {
                          "id": 89,
                          "name": "msg",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 4294967281,
                          "src": "1211:3:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_magic_message",
                            "typeString": "msg"
                          }
                        },
                        "id": 90,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "sender",
                        "nodeType": "MemberAccess",
                        "src": "1211:10:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      },
                      {
                        "id": 91,
                        "name": "_name",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 34,
                        "src": "1223:5:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        }
                      },
                      {
                        "id": 92,
                        "name": "_rollNumber",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 36,
                        "src": "1230:11:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        }
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        },
                        {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        },
                        {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        }
                      ],
                      "id": 88,
                      "name": "StudentRegistered",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 26,
                      "src": "1193:17:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_event_nonpayable$_t_address_$_t_string_memory_ptr_$_t_uint256_$returns$__$",
                        "typeString": "function (address,string memory,uint256)"
                      }
                    },
                    "id": 93,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "1193:49:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 94,
                  "nodeType": "EmitStatement",
                  "src": "1188:54:0"
                }
              ]
            },
            "functionSelector": "7cce1c03",
            "id": 96,
            "implemented": true,
            "kind": "function",
            "modifiers": [],
            "name": "registerStudent",
            "nodeType": "FunctionDefinition",
            "parameters": {
              "id": 39,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 34,
                  "mutability": "mutable",
                  "name": "_name",
                  "nodeType": "VariableDeclaration",
                  "scope": 96,
                  "src": "733:19:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 33,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "733:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 36,
                  "mutability": "mutable",
                  "name": "_rollNumber",
                  "nodeType": "VariableDeclaration",
                  "scope": 96,
                  "src": "754:19:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_uint256",
                    "typeString": "uint256"
                  },
                  "typeName": {
                    "id": 35,
                    "name": "uint256",
                    "nodeType": "ElementaryTypeName",
                    "src": "754:7:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_uint256",
                      "typeString": "uint256"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 38,
                  "mutability": "mutable",
                  "name": "_department",
                  "nodeType": "VariableDeclaration",
                  "scope": 96,
                  "src": "775:25:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 37,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "775:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "732:69:0"
            },
            "returnParameters": {
              "id": 40,
              "nodeType": "ParameterList",
              "parameters": [],
              "src": "809:0:0"
            },
            "scope": 200,
            "src": "708:542:0",
            "stateMutability": "nonpayable",
            "virtual": false,
            "visibility": "public"
          },
          {
            "body": {
              "id": 145,
              "nodeType": "Block",
              "src": "1391:323:0",
              "statements": [
                {
                  "expression": {
                    "arguments": [
                      {
                        "expression": {
                          "baseExpression": {
                            "id": 104,
                            "name": "students",
                            "nodeType": "Identifier",
                            "overloadedDeclarations": [],
                            "referencedDeclaration": 15,
                            "src": "1410:8:0",
                            "typeDescriptions": {
                              "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                              "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                            }
                          },
                          "id": 107,
                          "indexExpression": {
                            "expression": {
                              "id": 105,
                              "name": "msg",
                              "nodeType": "Identifier",
                              "overloadedDeclarations": [],
                              "referencedDeclaration": 4294967281,
                              "src": "1419:3:0",
                              "typeDescriptions": {
                                "typeIdentifier": "t_magic_message",
                                "typeString": "msg"
                              }
                            },
                            "id": 106,
                            "isConstant": false,
                            "isLValue": false,
                            "isPure": false,
                            "lValueRequested": false,
                            "memberName": "sender",
                            "nodeType": "MemberAccess",
                            "src": "1419:10:0",
                            "typeDescriptions": {
                              "typeIdentifier": "t_address",
                              "typeString": "address"
                            }
                          },
                          "isConstant": false,
                          "isLValue": true,
                          "isPure": false,
                          "lValueRequested": false,
                          "nodeType": "IndexAccess",
                          "src": "1410:20:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_struct$_Student_$10_storage",
                            "typeString": "struct StudentRegistry.Student storage ref"
                          }
                        },
                        "id": 108,
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "isRegistered",
                        "nodeType": "MemberAccess",
                        "referencedDeclaration": 9,
                        "src": "1410:33:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      },
                      {
                        "hexValue": "53747564656e74206e6f742072656769737465726564",
                        "id": 109,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": true,
                        "kind": "string",
                        "lValueRequested": false,
                        "nodeType": "Literal",
                        "src": "1445:24:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e",
                          "typeString": "literal_string \"Student not registered\""
                        },
                        "value": "Student not registered"
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        },
                        {
                          "typeIdentifier": "t_stringliteral_2b8f33b9c0ae0eb33da3bea71f67f449a8e48830130650b248e652df0aadb40e",
                          "typeString": "literal_string \"Student not registered\""
                        }
                      ],
                      "id": 103,
                      "name": "require",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [
                        4294967278,
                        4294967278
                      ],
                      "referencedDeclaration": 4294967278,
                      "src": "1402:7:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_require_pure$_t_bool_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (bool,string memory) pure"
                      }
                    },
                    "id": 110,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "1402:68:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 111,
                  "nodeType": "ExpressionStatement",
                  "src": "1402:68:0"
                },
                {
                  "expression": {
                    "arguments": [
                      {
                        "commonType": {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        },
                        "id": 119,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "leftExpression": {
                          "expression": {
                            "arguments": [
                              {
                                "id": 115,
                                "name": "_name",
                                "nodeType": "Identifier",
                                "overloadedDeclarations": [],
                                "referencedDeclaration": 98,
                                "src": "1495:5:0",
                                "typeDescriptions": {
                                  "typeIdentifier": "t_string_memory_ptr",
                                  "typeString": "string memory"
                                }
                              }
                            ],
                            "expression": {
                              "argumentTypes": [
                                {
                                  "typeIdentifier": "t_string_memory_ptr",
                                  "typeString": "string memory"
                                }
                              ],
                              "id": 114,
                              "isConstant": false,
                              "isLValue": false,
                              "isPure": true,
                              "lValueRequested": false,
                              "nodeType": "ElementaryTypeNameExpression",
                              "src": "1489:5:0",
                              "typeDescriptions": {
                                "typeIdentifier": "t_type$_t_bytes_storage_ptr_$",
                                "typeString": "type(bytes storage pointer)"
                              },
                              "typeName": {
                                "id": 113,
                                "name": "bytes",
                                "nodeType": "ElementaryTypeName",
                                "src": "1489:5:0",
                                "typeDescriptions": {}
                              }
                            },
                            "id": 116,
                            "isConstant": false,
                            "isLValue": false,
                            "isPure": false,
                            "kind": "typeConversion",
                            "lValueRequested": false,
                            "names": [],
                            "nodeType": "FunctionCall",
                            "src": "1489:12:0",
                            "tryCall": false,
                            "typeDescriptions": {
                              "typeIdentifier": "t_bytes_memory_ptr",
                              "typeString": "bytes memory"
                            }
                          },
                          "id": 117,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": false,
                          "lValueRequested": false,
                          "memberName": "length",
                          "nodeType": "MemberAccess",
                          "src": "1489:19:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_uint256",
                            "typeString": "uint256"
                          }
                        },
                        "nodeType": "BinaryOperation",
                        "operator": ">",
                        "rightExpression": {
                          "hexValue": "30",
                          "id": 118,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": true,
                          "kind": "number",
                          "lValueRequested": false,
                          "nodeType": "Literal",
                          "src": "1511:1:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_rational_0_by_1",
                            "typeString": "int_const 0"
                          },
                          "value": "0"
                        },
                        "src": "1489:23:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      },
                      {
                        "hexValue": "4e616d652063616e6e6f7420626520656d707479",
                        "id": 120,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": true,
                        "kind": "string",
                        "lValueRequested": false,
                        "nodeType": "Literal",
                        "src": "1514:22:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a",
                          "typeString": "literal_string \"Name cannot be empty\""
                        },
                        "value": "Name cannot be empty"
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        },
                        {
                          "typeIdentifier": "t_stringliteral_1786c81c5bf1c93c94a3e63df6f65dc894961d7358d06345daa60c7e17cb737a",
                          "typeString": "literal_string \"Name cannot be empty\""
                        }
                      ],
                      "id": 112,
                      "name": "require",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [
                        4294967278,
                        4294967278
                      ],
                      "referencedDeclaration": 4294967278,
                      "src": "1481:7:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_require_pure$_t_bool_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (bool,string memory) pure"
                      }
                    },
                    "id": 121,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "1481:56:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 122,
                  "nodeType": "ExpressionStatement",
                  "src": "1481:56:0"
                },
                {
                  "expression": {
                    "id": 129,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "lValueRequested": false,
                    "leftHandSide": {
                      "expression": {
                        "baseExpression": {
                          "id": 123,
                          "name": "students",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 15,
                          "src": "1558:8:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                            "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                          }
                        },
                        "id": 126,
                        "indexExpression": {
                          "expression": {
                            "id": 124,
                            "name": "msg",
                            "nodeType": "Identifier",
                            "overloadedDeclarations": [],
                            "referencedDeclaration": 4294967281,
                            "src": "1567:3:0",
                            "typeDescriptions": {
                              "typeIdentifier": "t_magic_message",
                              "typeString": "msg"
                            }
                          },
                          "id": 125,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": false,
                          "lValueRequested": false,
                          "memberName": "sender",
                          "nodeType": "MemberAccess",
                          "src": "1567:10:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_address",
                            "typeString": "address"
                          }
                        },
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "nodeType": "IndexAccess",
                        "src": "1558:20:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_struct$_Student_$10_storage",
                          "typeString": "struct StudentRegistry.Student storage ref"
                        }
                      },
                      "id": 127,
                      "isConstant": false,
                      "isLValue": true,
                      "isPure": false,
                      "lValueRequested": true,
                      "memberName": "name",
                      "nodeType": "MemberAccess",
                      "referencedDeclaration": 3,
                      "src": "1558:25:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_string_storage",
                        "typeString": "string storage ref"
                      }
                    },
                    "nodeType": "Assignment",
                    "operator": "=",
                    "rightHandSide": {
                      "id": 128,
                      "name": "_name",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 98,
                      "src": "1586:5:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_string_memory_ptr",
                        "typeString": "string memory"
                      }
                    },
                    "src": "1558:33:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage",
                      "typeString": "string storage ref"
                    }
                  },
                  "id": 130,
                  "nodeType": "ExpressionStatement",
                  "src": "1558:33:0"
                },
                {
                  "expression": {
                    "id": 137,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "lValueRequested": false,
                    "leftHandSide": {
                      "expression": {
                        "baseExpression": {
                          "id": 131,
                          "name": "students",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 15,
                          "src": "1602:8:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                            "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                          }
                        },
                        "id": 134,
                        "indexExpression": {
                          "expression": {
                            "id": 132,
                            "name": "msg",
                            "nodeType": "Identifier",
                            "overloadedDeclarations": [],
                            "referencedDeclaration": 4294967281,
                            "src": "1611:3:0",
                            "typeDescriptions": {
                              "typeIdentifier": "t_magic_message",
                              "typeString": "msg"
                            }
                          },
                          "id": 133,
                          "isConstant": false,
                          "isLValue": false,
                          "isPure": false,
                          "lValueRequested": false,
                          "memberName": "sender",
                          "nodeType": "MemberAccess",
                          "src": "1611:10:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_address",
                            "typeString": "address"
                          }
                        },
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "nodeType": "IndexAccess",
                        "src": "1602:20:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_struct$_Student_$10_storage",
                          "typeString": "struct StudentRegistry.Student storage ref"
                        }
                      },
                      "id": 135,
                      "isConstant": false,
                      "isLValue": true,
                      "isPure": false,
                      "lValueRequested": true,
                      "memberName": "department",
                      "nodeType": "MemberAccess",
                      "referencedDeclaration": 7,
                      "src": "1602:31:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_string_storage",
                        "typeString": "string storage ref"
                      }
                    },
                    "nodeType": "Assignment",
                    "operator": "=",
                    "rightHandSide": {
                      "id": 136,
                      "name": "_department",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 100,
                      "src": "1636:11:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_string_memory_ptr",
                        "typeString": "string memory"
                      }
                    },
                    "src": "1602:45:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage",
                      "typeString": "string storage ref"
                    }
                  },
                  "id": 138,
                  "nodeType": "ExpressionStatement",
                  "src": "1602:45:0"
                },
                {
                  "eventCall": {
                    "arguments": [
                      {
                        "expression": {
                          "id": 140,
                          "name": "msg",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 4294967281,
                          "src": "1688:3:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_magic_message",
                            "typeString": "msg"
                          }
                        },
                        "id": 141,
                        "isConstant": false,
                        "isLValue": false,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "sender",
                        "nodeType": "MemberAccess",
                        "src": "1688:10:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      },
                      {
                        "id": 142,
                        "name": "_name",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 98,
                        "src": "1700:5:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        }
                      }
                    ],
                    "expression": {
                      "argumentTypes": [
                        {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        },
                        {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        }
                      ],
                      "id": 139,
                      "name": "StudentUpdated",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 32,
                      "src": "1673:14:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_function_event_nonpayable$_t_address_$_t_string_memory_ptr_$returns$__$",
                        "typeString": "function (address,string memory)"
                      }
                    },
                    "id": 143,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "kind": "functionCall",
                    "lValueRequested": false,
                    "names": [],
                    "nodeType": "FunctionCall",
                    "src": "1673:33:0",
                    "tryCall": false,
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$__$",
                      "typeString": "tuple()"
                    }
                  },
                  "id": 144,
                  "nodeType": "EmitStatement",
                  "src": "1668:38:0"
                }
              ]
            },
            "functionSelector": "bcd90c99",
            "id": 146,
            "implemented": true,
            "kind": "function",
            "modifiers": [],
            "name": "updateStudent",
            "nodeType": "FunctionDefinition",
            "parameters": {
              "id": 101,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 98,
                  "mutability": "mutable",
                  "name": "_name",
                  "nodeType": "VariableDeclaration",
                  "scope": 146,
                  "src": "1336:19:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 97,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "1336:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 100,
                  "mutability": "mutable",
                  "name": "_department",
                  "nodeType": "VariableDeclaration",
                  "scope": 146,
                  "src": "1357:25:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 99,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "1357:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "1335:48:0"
            },
            "returnParameters": {
              "id": 102,
              "nodeType": "ParameterList",
              "parameters": [],
              "src": "1391:0:0"
            },
            "scope": 200,
            "src": "1313:401:0",
            "stateMutability": "nonpayable",
            "virtual": false,
            "visibility": "public"
          },
          {
            "body": {
              "id": 176,
              "nodeType": "Block",
              "src": "1880:163:0",
              "statements": [
                {
                  "assignments": [
                    161
                  ],
                  "declarations": [
                    {
                      "constant": false,
                      "id": 161,
                      "mutability": "mutable",
                      "name": "student",
                      "nodeType": "VariableDeclaration",
                      "scope": 176,
                      "src": "1891:22:0",
                      "stateVariable": false,
                      "storageLocation": "memory",
                      "typeDescriptions": {
                        "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                        "typeString": "struct StudentRegistry.Student"
                      },
                      "typeName": {
                        "id": 160,
                        "nodeType": "UserDefinedTypeName",
                        "pathNode": {
                          "id": 159,
                          "name": "Student",
                          "nodeType": "IdentifierPath",
                          "referencedDeclaration": 10,
                          "src": "1891:7:0"
                        },
                        "referencedDeclaration": 10,
                        "src": "1891:7:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_struct$_Student_$10_storage_ptr",
                          "typeString": "struct StudentRegistry.Student"
                        }
                      },
                      "visibility": "internal"
                    }
                  ],
                  "id": 165,
                  "initialValue": {
                    "baseExpression": {
                      "id": 162,
                      "name": "students",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 15,
                      "src": "1916:8:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                        "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                      }
                    },
                    "id": 164,
                    "indexExpression": {
                      "id": 163,
                      "name": "_studentAddress",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 148,
                      "src": "1925:15:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_address",
                        "typeString": "address"
                      }
                    },
                    "isConstant": false,
                    "isLValue": true,
                    "isPure": false,
                    "lValueRequested": false,
                    "nodeType": "IndexAccess",
                    "src": "1916:25:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_struct$_Student_$10_storage",
                      "typeString": "struct StudentRegistry.Student storage ref"
                    }
                  },
                  "nodeType": "VariableDeclarationStatement",
                  "src": "1891:50:0"
                },
                {
                  "expression": {
                    "components": [
                      {
                        "expression": {
                          "id": 166,
                          "name": "student",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 161,
                          "src": "1960:7:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                            "typeString": "struct StudentRegistry.Student memory"
                          }
                        },
                        "id": 167,
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "name",
                        "nodeType": "MemberAccess",
                        "referencedDeclaration": 3,
                        "src": "1960:12:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        }
                      },
                      {
                        "expression": {
                          "id": 168,
                          "name": "student",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 161,
                          "src": "1974:7:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                            "typeString": "struct StudentRegistry.Student memory"
                          }
                        },
                        "id": 169,
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "rollNumber",
                        "nodeType": "MemberAccess",
                        "referencedDeclaration": 5,
                        "src": "1974:18:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_uint256",
                          "typeString": "uint256"
                        }
                      },
                      {
                        "expression": {
                          "id": 170,
                          "name": "student",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 161,
                          "src": "1994:7:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                            "typeString": "struct StudentRegistry.Student memory"
                          }
                        },
                        "id": 171,
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "department",
                        "nodeType": "MemberAccess",
                        "referencedDeclaration": 7,
                        "src": "1994:18:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_string_memory_ptr",
                          "typeString": "string memory"
                        }
                      },
                      {
                        "expression": {
                          "id": 172,
                          "name": "student",
                          "nodeType": "Identifier",
                          "overloadedDeclarations": [],
                          "referencedDeclaration": 161,
                          "src": "2014:7:0",
                          "typeDescriptions": {
                            "typeIdentifier": "t_struct$_Student_$10_memory_ptr",
                            "typeString": "struct StudentRegistry.Student memory"
                          }
                        },
                        "id": 173,
                        "isConstant": false,
                        "isLValue": true,
                        "isPure": false,
                        "lValueRequested": false,
                        "memberName": "isRegistered",
                        "nodeType": "MemberAccess",
                        "referencedDeclaration": 9,
                        "src": "2014:20:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_bool",
                          "typeString": "bool"
                        }
                      }
                    ],
                    "id": 174,
                    "isConstant": false,
                    "isInlineArray": false,
                    "isLValue": false,
                    "isPure": false,
                    "lValueRequested": false,
                    "nodeType": "TupleExpression",
                    "src": "1959:76:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_tuple$_t_string_memory_ptr_$_t_uint256_$_t_string_memory_ptr_$_t_bool_$",
                      "typeString": "tuple(string memory,uint256,string memory,bool)"
                    }
                  },
                  "functionReturnParameters": 158,
                  "id": 175,
                  "nodeType": "Return",
                  "src": "1952:83:0"
                }
              ]
            },
            "functionSelector": "6b7b44d7",
            "id": 177,
            "implemented": true,
            "kind": "function",
            "modifiers": [],
            "name": "getStudent",
            "nodeType": "FunctionDefinition",
            "parameters": {
              "id": 149,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 148,
                  "mutability": "mutable",
                  "name": "_studentAddress",
                  "nodeType": "VariableDeclaration",
                  "scope": 177,
                  "src": "1789:23:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_address",
                    "typeString": "address"
                  },
                  "typeName": {
                    "id": 147,
                    "name": "address",
                    "nodeType": "ElementaryTypeName",
                    "src": "1789:7:0",
                    "stateMutability": "nonpayable",
                    "typeDescriptions": {
                      "typeIdentifier": "t_address",
                      "typeString": "address"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "1788:25:0"
            },
            "returnParameters": {
              "id": 158,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 151,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 177,
                  "src": "1835:13:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 150,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "1835:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 153,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 177,
                  "src": "1850:7:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_uint256",
                    "typeString": "uint256"
                  },
                  "typeName": {
                    "id": 152,
                    "name": "uint256",
                    "nodeType": "ElementaryTypeName",
                    "src": "1850:7:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_uint256",
                      "typeString": "uint256"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 155,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 177,
                  "src": "1859:13:0",
                  "stateVariable": false,
                  "storageLocation": "memory",
                  "typeDescriptions": {
                    "typeIdentifier": "t_string_memory_ptr",
                    "typeString": "string"
                  },
                  "typeName": {
                    "id": 154,
                    "name": "string",
                    "nodeType": "ElementaryTypeName",
                    "src": "1859:6:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_string_storage_ptr",
                      "typeString": "string"
                    }
                  },
                  "visibility": "internal"
                },
                {
                  "constant": false,
                  "id": 157,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 177,
                  "src": "1874:4:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_bool",
                    "typeString": "bool"
                  },
                  "typeName": {
                    "id": 156,
                    "name": "bool",
                    "nodeType": "ElementaryTypeName",
                    "src": "1874:4:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_bool",
                      "typeString": "bool"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "1834:45:0"
            },
            "scope": 200,
            "src": "1769:274:0",
            "stateMutability": "view",
            "virtual": false,
            "visibility": "public"
          },
          {
            "body": {
              "id": 185,
              "nodeType": "Block",
              "src": "2176:49:0",
              "statements": [
                {
                  "expression": {
                    "expression": {
                      "id": 182,
                      "name": "studentAddresses",
                      "nodeType": "Identifier",
                      "overloadedDeclarations": [],
                      "referencedDeclaration": 18,
                      "src": "2194:16:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_array$_t_address_$dyn_storage",
                        "typeString": "address[] storage ref"
                      }
                    },
                    "id": 183,
                    "isConstant": false,
                    "isLValue": false,
                    "isPure": false,
                    "lValueRequested": false,
                    "memberName": "length",
                    "nodeType": "MemberAccess",
                    "src": "2194:23:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_uint256",
                      "typeString": "uint256"
                    }
                  },
                  "functionReturnParameters": 181,
                  "id": 184,
                  "nodeType": "Return",
                  "src": "2187:30:0"
                }
              ]
            },
            "functionSelector": "28bcb51a",
            "id": 186,
            "implemented": true,
            "kind": "function",
            "modifiers": [],
            "name": "getTotalStudents",
            "nodeType": "FunctionDefinition",
            "parameters": {
              "id": 178,
              "nodeType": "ParameterList",
              "parameters": [],
              "src": "2143:2:0"
            },
            "returnParameters": {
              "id": 181,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 180,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 186,
                  "src": "2167:7:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_uint256",
                    "typeString": "uint256"
                  },
                  "typeName": {
                    "id": 179,
                    "name": "uint256",
                    "nodeType": "ElementaryTypeName",
                    "src": "2167:7:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_uint256",
                      "typeString": "uint256"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "2166:9:0"
            },
            "scope": 200,
            "src": "2118:107:0",
            "stateMutability": "view",
            "virtual": false,
            "visibility": "public"
          },
          {
            "body": {
              "id": 198,
              "nodeType": "Block",
              "src": "2372:64:0",
              "statements": [
                {
                  "expression": {
                    "expression": {
                      "baseExpression": {
                        "id": 193,
                        "name": "students",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 15,
                        "src": "2390:8:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_mapping$_t_address_$_t_struct$_Student_$10_storage_$",
                          "typeString": "mapping(address => struct StudentRegistry.Student storage ref)"
                        }
                      },
                      "id": 195,
                      "indexExpression": {
                        "id": 194,
                        "name": "_studentAddress",
                        "nodeType": "Identifier",
                        "overloadedDeclarations": [],
                        "referencedDeclaration": 188,
                        "src": "2399:15:0",
                        "typeDescriptions": {
                          "typeIdentifier": "t_address",
                          "typeString": "address"
                        }
                      },
                      "isConstant": false,
                      "isLValue": true,
                      "isPure": false,
                      "lValueRequested": false,
                      "nodeType": "IndexAccess",
                      "src": "2390:25:0",
                      "typeDescriptions": {
                        "typeIdentifier": "t_struct$_Student_$10_storage",
                        "typeString": "struct StudentRegistry.Student storage ref"
                      }
                    },
                    "id": 196,
                    "isConstant": false,
                    "isLValue": true,
                    "isPure": false,
                    "lValueRequested": false,
                    "memberName": "isRegistered",
                    "nodeType": "MemberAccess",
                    "referencedDeclaration": 9,
                    "src": "2390:38:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_bool",
                      "typeString": "bool"
                    }
                  },
                  "functionReturnParameters": 192,
                  "id": 197,
                  "nodeType": "Return",
                  "src": "2383:45:0"
                }
              ]
            },
            "functionSelector": "b8b2e42c",
            "id": 199,
            "implemented": true,
            "kind": "function",
            "modifiers": [],
            "name": "isStudentRegistered",
            "nodeType": "FunctionDefinition",
            "parameters": {
              "id": 189,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 188,
                  "mutability": "mutable",
                  "name": "_studentAddress",
                  "nodeType": "VariableDeclaration",
                  "scope": 199,
                  "src": "2320:23:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_address",
                    "typeString": "address"
                  },
                  "typeName": {
                    "id": 187,
                    "name": "address",
                    "nodeType": "ElementaryTypeName",
                    "src": "2320:7:0",
                    "stateMutability": "nonpayable",
                    "typeDescriptions": {
                      "typeIdentifier": "t_address",
                      "typeString": "address"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "2319:25:0"
            },
            "returnParameters": {
              "id": 192,
              "nodeType": "ParameterList",
              "parameters": [
                {
                  "constant": false,
                  "id": 191,
                  "mutability": "mutable",
                  "name": "",
                  "nodeType": "VariableDeclaration",
                  "scope": 199,
                  "src": "2366:4:0",
                  "stateVariable": false,
                  "storageLocation": "default",
                  "typeDescriptions": {
                    "typeIdentifier": "t_bool",
                    "typeString": "bool"
                  },
                  "typeName": {
                    "id": 190,
                    "name": "bool",
                    "nodeType": "ElementaryTypeName",
                    "src": "2366:4:0",
                    "typeDescriptions": {
                      "typeIdentifier": "t_bool",
                      "typeString": "bool"
                    }
                  },
                  "visibility": "internal"
                }
              ],
              "src": "2365:6:0"
            },
            "scope": 200,
            "src": "2291:145:0",
            "stateMutability": "view",
            "virtual": false,
            "visibility": "public"
          }
        ],
        "scope": 201,
        "src": "60:2379:0"
      }
    ],
    "src": "33:2406:0"
  },
  "compiler": {
    "name": "solc",
    "version": "0.8.0+commit.c7dfd78e.Emscripten.clang"
  },
  "networks": {
    "1763922707527": {
      "events": {},
      "links": {},
      "address": "0x8f7b81c172585a8398bD3ac4e341317c84fa9CDe",
      "transactionHash": "0x3cf63e302efaeb4fc23fed16a2ac841c73cf614ae89f23bb40a484e9fbe452f2"
    }
  },
  "schemaVersion": "3.4.16",
  "updatedAt": "2025-11-23T18:32:47.641Z",
  "networkType": "ethereum",
  "devdoc": {
    "kind": "dev",
    "methods": {},
    "version": 1
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "version": 1
  }
}
        ];
        
        // Your contract address (from deployment)
        const contractAddress = "0xA6ac5419f8532d6ece981d67e7D000102689F87C"; // Replace with your contract address
        
        contract = new web3.eth.Contract(contractABI, contractAddress);
        
        document.getElementById("status").innerText = "Connected ✓";
        document.getElementById("accountInfo").innerText = "Account: " + userAccount;
        
        // Load initial count
        getCount();
    } catch (error) {
        console.error("Error:", error);
        document.getElementById("status").innerText = "Connection Failed";
    }
}

async function getCount() {
    try {
        const count = await contract.methods.getCount().call();
        document.getElementById("countDisplay").innerText = count;
    } catch (error) {
        console.error("Error:", error);
    }
}

async function increment() {
    try {
        await contract.methods.increment().send({ from: userAccount });
        await getCount();
        alert("Incremented successfully!");
    } catch (error) {
        console.error("Error:", error);
        alert("Error: " + error.message);
    }
}

async function decrement() {
    try {
        await contract.methods.decrement().send({ from: userAccount });
        await getCount();
        alert("Decremented successfully!");
    } catch (error) {
        console.error("Error:", error);
        alert("Error: " + error.message);
    }
}

async function reset() {
    try {
        await contract.methods.reset().send({ from: userAccount });
        await getCount();
        alert("Reset successfully!");
    } catch (error) {
        console.error("Error:", error);
        alert("Error: " + error.message);
    }
}

// Initialize when page loads
window.addEventListener('load', initWeb3);