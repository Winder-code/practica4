const { exec } = require('child_process');

test('Mensaje de hola mundo', done => {
    exec('node index.js', (error, stdout, stderr) => {
        expect(stdout).toBe('Hola mundo!\n');
        done();
    });
}); 