import IAddress from "../valueObjects/address.jd";
import IPhoneNumber from "../valueObjects/phoneNumber.js";
import IUserId from "../valueObjects/userId.js";

/**
 * @class
 * @property {IUserId} Id
 * @property {string} Name
 * @property {IAddress} Address
 * @property {IPhoneNumber} PhoneNumber
 */
class User {
  Id;
  Name;
  Address;
  PhoneNumber;

  /**
   * @param {IUserId} id
   * @param {string} name
   * @param {IAddress} address
   * @param {IPhoneNumber} phoneNumber
   */
  constructor(id, name, address, phoneNumber) {
    this.Id = id;
    this.Name = name;
    this.Address = address;
    this.PhoneNumber = phoneNumber;
  }
}

export { User };