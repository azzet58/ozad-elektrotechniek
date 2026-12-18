"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { FadeIn } from "@/components/animations/fade-in";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendContactForm } from "@/app/actions/contact";

export default function Contact() {
  const [state, formAction, isPending] = useActionState(sendContactForm, null);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div data-nav-theme="light" className="pt-24 lg:pt-36">
      <Container>
        <PageBreadcrumb current="Contact" />
        <FadeIn>
          <h1 className="font-heading mb-12 text-4xl md:text-5xl 2xl:mb-24 2xl:text-7xl">
            Neem contact op
          </h1>
          <div className="mb-12 max-w-3xl lg:mb-24">
            <p className="font-medium text-neutral-500 2xl:text-2xl">
              Heeft u vragen of wilt u meer informatie? Neem dan gerust contact
              met ons op via het contactformulier hieronder of via WhatsApp.
            </p>
          </div>

          {/* Submitted via onSubmit, not action={formAction}: React clears a
              form after its action, so a visitor would lose their message
              when sending fails. It is cleared only after a success. */}
          <form
            ref={formRef}
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              startTransition(() => formAction(formData));
            }}
          >
            <input
              type="text"
              name="honeypot"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <FieldSet className="mb-12 lg:mb-24">
              <FieldGroup>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="name" className="2xl:text-xl">
                      Naam
                    </FieldLabel>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      className="h-12 md:!text-base 2xl:h-16 2xl:!text-xl"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="phone" className="2xl:text-xl">
                      Telefoonnummer
                    </FieldLabel>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      className="h-12 md:!text-base 2xl:h-16 2xl:!text-xl"
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="email" className="2xl:text-xl">
                    E-mailadres
                  </FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="h-12 md:!text-base 2xl:h-16 2xl:!text-xl"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message" className="2xl:text-xl">
                    Bericht
                  </FieldLabel>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    maxLength={5000}
                    className="h-36 md:!text-base 2xl:h-64 2xl:!text-xl"
                  />
                </Field>

                <p
                  role="status"
                  className={state?.success ? "text-green-600" : "text-red-500"}
                  hidden={!state}
                >
                  {state?.message}
                </p>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="cursor-pointer self-start rounded-full bg-blue-600 p-4 text-xs font-bold hover:bg-blue-700 disabled:opacity-50 md:text-sm 2xl:p-6 2xl:text-lg"
                >
                  {isPending ? "Versturen..." : "Versturen"}
                </Button>
              </FieldGroup>
            </FieldSet>
          </form>
        </FadeIn>
      </Container>
      <FadeIn>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d157461.3410764555!2d4.3260223081810745!3d51.927871036392354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c5b7605f54c47d%3A0x5229bbac955e4b85!2sRotterdam!5e0!3m2!1sen!2snl!4v1767195798995!5m2!1sen!2snl"
            allowFullScreen
            height="800"
            loading="lazy"
            className="h-[50vh] w-full lg:h-[100vh]"
            title="Locatie Özad Elektrotechniek Rotterdam"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </FadeIn>
    </div>
  );
}
