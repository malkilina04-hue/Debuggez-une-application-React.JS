import { fireEvent, render, screen, within } from "@testing-library/react";
import { api, DataProvider } from "../../contexts/DataContext";
import Home from "./index";
// Fausses données pour le test : 2 événements
const data = {
  focus: [
    {
      title: "World economic forum",
      description: "Oeuvre à la coopération entre le secteur public et le privé.",
      date: "2022-01-29T20:28:45.744Z",
      cover: "/images/evangeline-shaw-nwLTVwb7DbU-unsplash1.png",
    },
  ],
  events: [
    {
      id: 1,
      type: "forum",
      date: "2022-01-10T10:00:00.000Z",
      title: "Forum ancien",
      cover: "/images/stem-list-EVgsAbL51Rk-unsplash.png",
      description: "Un ancien forum",
      nb_guesses: 100,
      periode: "10-11 Janvier",
      prestations: ["1 espace d’exposition"],
    },
    {
      id: 2,
      type: "conférence",
      date: "2022-06-20T10:00:00.000Z",
      title: "Conférence récente",
      cover: "/images/stem-list-EVgsAbL51Rk-unsplash.png",
      description: "Une conférence récente",
      nb_guesses: 200,
      periode: "20-21 Juin",
      prestations: ["1 scène principale"],
    },
  ],
};

describe("When Form is created", () => {
  it("a list of fields card is displayed", async () => {
    render(<Home />);
    await screen.findByText("Email");
    await screen.findByText("Nom");
    await screen.findByText("Prénom");
    await screen.findByText("Personel / Entreprise");
  });

  describe("and a click is triggered on the submit button", () => {
    it("the success message is displayed", async () => {
      render(<Home />);
      fireEvent(
        await screen.findByText("Envoyer"),
        new MouseEvent("click", {
          cancelable: true,
          bubbles: true,
        })
      );
      await screen.findByText("En cours");
      await screen.findByText("Message envoyé !");
    });
  });

});


describe("When a page is created", () => {
  it("a list of events is displayed", async () => {
    api.loadData = jest.fn().mockReturnValue(data);
    render(
      <DataProvider>
        <Home />
      </DataProvider>
    );
    await screen.findByText("Forum ancien");
  });

  it("a list a people is displayed", async () => {
    render(<Home />);
    await screen.findByText("Samira");
    await screen.findByText("Jean-baptiste");
    await screen.findByText("Alice");
  })

  it("a footer is displayed", async () => {
    render(<Home />);
    await screen.findByText("Contactez-nous");
    await screen.findByText("contact@724events.com");
  })

  it("an event card, with the last event, is displayed", async () => {
    api.loadData = jest.fn().mockReturnValue(data);
    render(
      <DataProvider>
        <Home />
      </DataProvider>
    );
const footer = await screen.findByRole("contentinfo");
    // la dernière prestation est dans le bas de page
    await within(footer).findByText("Conférence récente");
  });

});