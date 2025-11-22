const { AddNoteScreen, NoteScreen, NoteListScreen } =
  require('../../../src/screens/add-note.screen');
const EditNoteScreen =
  require('../../../src/screens/flows/functions');
const data = require('../../../src/screens/data/notes.data');

describe('test', () => {
  it('@smoke add a new note, save changes & verify note', async () => {
    const title = data.uniqueTitle();
    const note  = data.sampleBody;

    await EditNoteScreen.skipTutorial();
    await EditNoteScreen.addAndSaveNote(title, note);

    // go back to list
    await driver.back();
    await NoteListScreen.list.waitForDisplayed({ timeout: 5000 });

    // verify our note is there
    await expect(NoteListScreen.byTitle(title)).toBeExisting();
  });
});