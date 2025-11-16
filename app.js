const yargs = require("yargs");
const contact = require("./contacts");

yargs
  .command({
    command: "add",
    describe: "Add a new contact",
    builder: {
      name: {
        describe: "Contact name",
        demandOption: true,
        type: "string",
      },
      phone: {
        describe: "Contact phone",
        demandOption: true,
        type: "string",
      },
      email: {
        describe: "Contact email",
        //   demandOption: false,
        type: "string",
      },
    },
    handler(argv) {
      contact.saveContact(argv.name, argv.phone, argv.email);
    },
  })
  .demandCommand();

yargs.command({
  command: "list",
  describe: "List all contacts",
  handler() {
    contact.listContact();
  },
});

yargs.command({
  command: "details",
  describe: "Details contact by name",
  builder: {
    name: {
      describe: "Contact name",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    contact.detailsContact(argv.name);
  },
});
yargs.command({
  command: "delete",
  describe: "Delete contact by name",
  builder: {
    name: {
      describe: "Contact name",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    contact.deleteContact(argv.name);
  },
});

yargs.parse();
