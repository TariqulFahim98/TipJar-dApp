// SPDX-License-Identifier: MIT
pragma solidity ^0.8.8;

contract TipJar{
    struct Tip{
        address from;
        string name;
        string message;
        uint256 amount; 
    }
    event TipRecieved(address indexed from, string name, string message, uint amount);
    Tip[] public tips;

    function sendTip(string calldata _name,string calldata _message)payable public{
        require(msg.value > 0,"TIPJAR! You must tip something!");
        tips.push(Tip(msg.sender,_name,_message,msg.value));
        emit TipRecieved(msg.sender, _name, _message, msg.value);
    }
    function getAllTips()public view returns(Tip[]memory){
        return tips;
    }
}