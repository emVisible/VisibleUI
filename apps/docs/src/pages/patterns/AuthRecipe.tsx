import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Checkbox, Switch, TextField } from "@visible-ui/react";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { recipesCopy } from "../../content/recipes";

export function AuthRecipe() {
  const copy = pickCopy(useDocsLocale(), recipesCopy);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const [name, setName] = useState("Ametrine Workspace");
  const [digest, setDigest] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [saved, setSaved] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = copy.emailError;
    if (password.length < 8) next.password = copy.passwordError;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitting(true);
    setSignedInEmail(null);
    const submittedEmail = email;
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedInEmail(submittedEmail);
    }, 350);
  };

  return (
    <div className="docs-recipe-grid">
      <Card>
        <CardHeader>
          <CardTitle>{copy.signInTitle}</CardTitle>
          <CardDescription>{copy.signInDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="docs-recipe-form" noValidate onSubmit={submit}>
            <TextField
              label={copy.emailLabel}
              type="email"
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={errors.email}
              required
            />
            <TextField
              label={copy.passwordLabel}
              type="password"
              autoComplete="current-password"
              placeholder={copy.passwordPlaceholder}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errors.password}
              required
            />
            <Button type="submit" loading={submitting}>
              {submitting ? copy.signInLoading : copy.signInAction}
            </Button>
          </form>
          {signedInEmail ? <Alert tone="success">{copy.signInSuccess.replace("{email}", signedInEmail)}</Alert> : null}
          <p className="docs-caption">{copy.signInHint}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{copy.prefsTitle}</CardTitle>
          <CardDescription>{copy.prefsDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="docs-recipe-form">
            <TextField label={copy.nameLabel} description={copy.nameHelp} value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} />
            <Checkbox label={copy.digestLabel} description={copy.digestHelp} checked={digest} onCheckedChange={(value) => { setDigest(value === true); setSaved(false); }} />
            <Switch label={copy.twoFactorLabel} description={copy.twoFactorHelp} checked={twoFactor} onCheckedChange={(value) => { setTwoFactor(value); setSaved(false); }} />
            <div className="docs-recipe-actions">
              <Button onClick={() => setSaved(true)}>{copy.savePrefs}</Button>
              {saved ? <span className="docs-live" role="status" aria-live="polite">{copy.savedPrefs}</span> : null}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
