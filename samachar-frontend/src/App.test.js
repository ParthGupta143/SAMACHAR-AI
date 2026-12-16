import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useUser } from "@clerk/clerk-react";
import { getCategories, getEditions, getProfile } from "./api";
import App from "./App";

jest.mock("@clerk/clerk-react", () => ({
  useUser: jest.fn(),
  SignIn: () => <div>Clerk sign in</div>,
  SignUp: () => <div>Clerk sign up</div>,
  SignedIn: ({ children }) => children,
  UserButton: () => null,
}));
jest.mock("./api");
jest.mock("axios");

const older = { id: 2, title: "RBI changes the repo rate", summary: "Banking policy update", category: "Economy & Banking", source_name: "PIB", exam_relevance_score: 9 };
const newer = { id: 1, title: "Parliament opens a new session", summary: "A governance update", category: "Politics & Governance", source_name: "PIB", exam_relevance_score: 8 };

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  window.scrollTo = jest.fn();
  getCategories.mockResolvedValue({ data: { categories: [] } });
  getProfile.mockResolvedValue({ data: { total_attempts: 0, history: [] } });
  getEditions.mockResolvedValue({ data: { editions: [
    { date: "2026-06-10", articles: [newer] },
    { date: "2026-06-09", articles: [older] },
  ] } });
});

function navigate(hash) {
  window.history.replaceState(null, "", hash);
  fireEvent(window, new Event("hashchange"));
}

test("opens Clerk login and registration as separate entry screens", () => {
  useUser.mockReturnValue({ isLoaded: true, isSignedIn: false });
  const { unmount } = render(<App />);
  expect(screen.getByText("Clerk sign in")).toBeInTheDocument();
  unmount();
  window.history.replaceState(null, "", "/?auth=register");
  render(<App />);
  expect(screen.getByText("Clerk sign up")).toBeInTheDocument();
});

test("opens a previous edition and keeps a saved story after remount", async () => {
  useUser.mockReturnValue({ isLoaded: true, isSignedIn: true, user: { id: "test-reader" } });
  const { unmount } = render(<App />);
  await screen.findByRole("heading", { name: newer.title });
  fireEvent.change(screen.getByRole("combobox", { name: "Choose edition" }), { target: { value: "2026-06-09" } });
  await screen.findByRole("heading", { name: older.title });
  fireEvent.click(screen.getByRole("button", { name: `Save ${older.title}` }));
  await waitFor(() => expect(localStorage.getItem("samachar.newspaper.v1.test-reader")).toContain(older.title));
  navigate("#saved");
  expect(await screen.findByRole("heading", { name: "Saved Stories" })).toBeInTheDocument();
  unmount();
  render(<App />);
  expect(await screen.findByRole("heading", { name: older.title })).toBeInTheDocument();
  navigate("#exam/banking");
  expect(await screen.findByRole("heading", { name: "Banking Desk" })).toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: older.title })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: newer.title })).not.toBeInTheDocument();
});
