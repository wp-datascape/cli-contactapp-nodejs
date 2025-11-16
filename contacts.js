const fs = require("fs");
const chalk = require("chalk");
const validator = require("validator");

const dirPath = "./data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}

const dataPath = "./data/data.json";
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]", "utf-8");
}

const fetchData = () => {
  const fileBuffer = fs.readFileSync(dataPath, "utf-8");
  const contacts = JSON.parse(fileBuffer);
  return contacts;
};

const saveContact = (name, phone, email) => {
  const contacts = fetchData();
  const contact = { name, phone, email };
  /**Check unique username */
  const checkUnique = contacts.find((contact) => contact.name === name);

  if (checkUnique) {
    console.info(
      chalk.red.inverse.bold("Contact already exists, use other data")
    );
    return false;
  }
  /**Check valid email */

  if (email) {
    if (!validator.isEmail(email)) {
      console.info(chalk.red.inverse.bold("Please enter a valid email"));
      return false;
    }
  }
  /**Check valid phone number */
  if (!validator.isMobilePhone(phone, "id-ID")) {
    console.info(chalk.red.inverse.bold("Please enter a valid phone number"));
    return false;
  }

  contacts.push(contact);
  fs.writeFileSync(dataPath, JSON.stringify(contacts));
  console.info(chalk.greenBright.inverse.bold("Contact added successfully"));
};

const listContact = () => {
  const contacts = fetchData();
  console.info(chalk.cyanBright.inverse.bold("Contacts List:"));
  contacts.forEach((contact, i) => {
    console.info(`${i + 1}. ${contact.name} - ${contact.phone}`);
  });
};

const detailsContact = (name) => {
  const contacts = fetchData();
  const contact = contacts.find(
    (contact) => contact.name.toLowerCase() === name.toLowerCase()
  );
  if (!contact) {
    console.info(chalk.red.inverse.bold(`${name} not found`));
    return false;
  }
  console.info(chalk.cyanBright.inverse.bold("Contact Details:"));
  console.info(`Name: ${contact.name}`);
  console.info(`Phone: ${contact.phone}`);
  if (contact.email) {
    console.info(`Email: ${contact.email}`);
  } else {
    const message = chalk.red.bold("Not found");
    console.info(`Email: ${message}`);
  }
};

const deleteContact = (name) => {
  const contacts = fetchData();
  const newContacts = contacts.filter(
    (contact) => contact.name.toLowerCase() !== name.toLowerCase()
  );
  if (contacts.length === newContacts.length) {
    console.info(chalk.red.inverse.bold(`${name} not found`));
    return false;
  }
  fs.writeFileSync(dataPath, JSON.stringify(newContacts));
  console.info(
    chalk.yellowBright.inverse.bold(`${name} Has been deleted successfully`)
  );
};

module.exports = {
  saveContact,
  listContact,
  detailsContact,
  deleteContact,
};
