import CurrencyScreen from "@/app/protected/groups/currency";
import NewGroupScreen from "@/app/protected/groups/new";
import { groupsTable, syncQueue } from "@/lib/db/schema";
import { GROUP_LIMIT } from "@/lib/groups";
import { system } from "@/test/system-setup";
import { createGroup } from "@/test/factories";
import { pressHeaderButton } from "@/test/header";
import { renderRouter } from "@/test/test-utils";
import { act, screen, userEvent } from "@testing-library/react-native";
import { router } from "expo-router";
import { Alert, Text } from "react-native";

const routerContext = {
  "/protected/index": () => <Text>Group list</Text>,
  "/protected/groups/currency": () => <CurrencyScreen />,
  "/protected/groups/new": () => <NewGroupScreen />,
};

const renderNewGroup = async () => {
  await renderRouter(routerContext, system, { initialUrl: "/protected" });
  await act(() => router.navigate("/protected/groups/new"));
};

const fillAndSave = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByPlaceholderText("Name"), "Tokyo");
  await user.type(screen.getByPlaceholderText("New member"), "Alice");
  await pressHeaderButton("Save");
};

describe("NewGroupScreen", () => {
  it("creates the group in the device's currency by default", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await fillAndSave(user);

    expect(
      system.db
        .select()
        .from(groupsTable)
        .all()
        .map((group) => group.currency),
    ).toEqual(["USD"]);
  });

  it("creates the group in the chosen currency", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await user.type(screen.getByPlaceholderText("Name"), "Tokyo");
    await user.type(screen.getByPlaceholderText("New member"), "Alice");
    await user.press(screen.getByRole("button", { name: "Currency" }));
    await user.type(screen.getByPlaceholderText("Search for a code (EUR, USD…)"), "jpy");
    await user.press(screen.getByRole("button", { name: "JPY" }));
    await pressHeaderButton("Save");

    expect(
      system.db
        .select()
        .from(groupsTable)
        .all()
        .map(({ name, currency, members }) => ({ name, currency, members })),
    ).toEqual([{ name: "Tokyo", currency: "JPY", members: JSON.stringify(["Alice"]) }]);
  });

  it("lists the popular currencies first, then the others in alphabetical order", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await user.press(screen.getByRole("button", { name: "Currency" }));

    const codes = screen.getAllByRole("button", { name: /^[A-Z]{3}$/ }).map((row) => row.props.accessibilityLabel);
    expect(codes.slice(0, 9)).toEqual(["EUR", "USD", "GBP", "CHF", "CAD", "AUD", "JPY", "AED", "AFN"]);
  });

  it("marks the current currency and tells when none matches the search", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await user.press(screen.getByRole("button", { name: "Currency" }));
    await user.type(screen.getByPlaceholderText("Search for a code (EUR, USD…)"), "usd");
    expect(screen.getByRole("button", { name: "USD", selected: true })).toBeOnTheScreen();

    await user.type(screen.getByPlaceholderText("Search for a code (EUR, USD…)"), "xyz");
    expect(screen.getByText("No currency found.")).toBeOnTheScreen();
  });

  it("goes back to the group list without leaving the form behind it", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await fillAndSave(user);

    expect(screen.getByText("Group list")).toBeOnTheScreen();
    expect(router.canGoBack()).toBe(false);
  });

  it("focuses only the members added after the first one", async () => {
    const user = userEvent.setup();
    await renderNewGroup();

    await user.press(screen.getByText("Add a member"));

    expect(screen.getAllByPlaceholderText("New member").map((input) => input.props.autoFocus)).toEqual([false, true]);
  });

  it("explains why a group beyond the limit can't be created", async () => {
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    for (let i = 0; i < GROUP_LIMIT; i++) {
      createGroup(system);
    }
    const user = userEvent.setup();
    await renderNewGroup();

    try {
      await fillAndSave(user);

      expect(alert).toHaveBeenCalledWith(
        "Too many groups",
        "You can be in at most 90 groups. Leave or delete one first.",
      );
    } finally {
      alert.mockRestore();
    }

    expect(system.db.select().from(groupsTable).all()).toHaveLength(GROUP_LIMIT);
    expect(system.db.select().from(syncQueue).all()).toEqual([]);
  });
});
