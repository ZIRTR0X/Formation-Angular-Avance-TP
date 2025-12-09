describe('Movies', () => {
    beforeEach(() => {
        cy.login('julien.theme@accenture.com', 'accenture');
    });

    afterEach(() => {
        cy.clearCookies();
        cy.clearLocalStorage();
    });

    describe('List', () => {
        it('should display a list of movies', () => {
            cy.get('app-movies-list-page p').eq(0).contains('Movies count');
            cy.get('app-movies-list-page app-movies-card').should('have.length', 15);
        });

        it('should add a new movie', () => {
            cy.get('input[formControlName="title"]').type('Movie Test E2E');
            cy.get('input[formControlName="description"]').type('Description Test E2E');
            cy.get('form button[type="submit"]').click();      
            cy.get('app-movies-list-page app-movies-card').should('have.length', 16);
        });
    });

    describe('Details', () => {
        it('should display movie details', () => {
            cy.get('app-movies-card').first().click();
            cy.get('h1').contains('Movie details');
            cy.get('h2').contains('Titanic');
            cy.get('p').eq(0).contains('Description: A love story set on the ill-fated Titanic.');
            cy.get('p').eq(1).contains('Release Date: Dec 19, 1997');
            cy.get('p').eq(2).contains('Main Actors: Leonardo DiCaprio, Kate Winslet, Billy Zane, Gloria Stuart');
            cy.get('p').eq(3).contains('Rotten Tomatoes Score: 87%');
            cy.get('p').eq(4).contains('Director: James Cameron');
            cy.get('p').eq(5).contains('Producer: James Cameron');
        });
    });
});
