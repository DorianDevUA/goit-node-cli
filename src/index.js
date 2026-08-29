import { program } from 'commander';
import api from './contacts.js';

program
  .option('-a, --action <type>', 'choose action')
  .option('-i, --id <type>', 'user id')
  .option('-n, --name <type>', 'user name')
  .option('-e, --email <type>', 'user email')
  .option('-p, --phone <type>', 'user phone');

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case 'list': {
      const data = await api.listContacts();
      console.log(data);
      break;
    }

    case 'get': {
      const data = await api.getContactById(id);
      console.log(data);
      break;
    }

    case 'add': {
      const data = await api.addContact(name, email, phone);
      console.log(data);
      break;
    }

    case 'remove': {
      const data = await api.removeContact(id);
      console.log(data);
      break;
    }

    default: {
      console.warn('\x1B[31m Unknown action type!');
    }
  }
}

invokeAction(options);
