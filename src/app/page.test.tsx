import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home page", () => {
  it("renders a cleaner, more readable hero and pricing CTA", () => {
    render(<Home />);

    const brand = screen.getByText("TanzaBananza");
    expect(brand).toHaveClass("text-xl");

    const brandSubtitle = screen.getAllByText(/авторский курс по закупкам из китая/i)[0];
    expect(brandSubtitle).toHaveClass("text-lg");

    const heroHeading = screen.getByRole("heading", {
      level: 1,
      name: /научись заказывать из китая уверенно, выгодно и без ошибок/i,
    });
    expect(heroHeading).toBeInTheDocument();
    expect(heroHeading).toHaveClass("text-3xl");
    expect(heroHeading).toHaveClass("lg:text-5xl");

    const heroImage = screen.getByRole("img", {
      name: /успешная ученица курса tanzabananza/i,
    });

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", expect.stringContaining("hero-user-business-woman.jpg"));

    expect(screen.queryByText(/реальный образ результата/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/без хаоса и посредников/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/фокус курса/i)).not.toBeInTheDocument();

    const primaryCta = screen.getByRole("button", {
      name: /записаться на курс/i,
    });

    expect(primaryCta).toBeInTheDocument();
    expect(primaryCta).toHaveClass("text-white");
    expect(primaryCta).toHaveClass("bg-black");
    expect(primaryCta).toHaveClass("text-base");
    expect(primaryCta).toHaveClass("font-semibold");

    const pricingCta = screen.getByRole("link", { name: /^выбрать тариф$/i });
    expect(pricingCta).toHaveClass("bg-black");
    expect(pricingCta).toHaveClass("text-white");
    expect(pricingCta).toHaveClass("text-base");
    expect(pricingCta).toHaveClass("font-semibold");

    const programDescription = screen.getByText(
      /программа выстроена так, чтобы ты шаг за шагом разобралась в закупках — от поиска товара до доставки и первых заказов/i,
    );
    expect(programDescription).toHaveClass("text-lg");

    expect(
      screen.getByRole("link", { name: /смотреть программу/i }),
    ).toBeInTheDocument();
  });
});
