import { jsxDEV as _jsxDEV, Fragment as _Fragment } from "react/jsx-dev-runtime";
const {
  useState,
  useRef,
  useEffect
} = React;
const NotebookBg = ({
  children
}) => /*#__PURE__*/_jsxDEV("div", {
  style: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflowY: "auto",
    background: "repeating-linear-gradient(#FBF7EE 0px, #FBF7EE 27px, #D9E1F0 28px, #FBF7EE 29px)"
  },
  children: [/*#__PURE__*/_jsxDEV("div", {
    style: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 32,
      width: 1,
      background: "rgba(201,132,122,0.5)",
      pointerEvents: "none"
    }
  }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
    style: {
      paddingLeft: 8
    },
    children: children
  }, void 0, false)]
}, void 0, true);
const Stamp = ({
  text = "VERIFIED",
  size = "md"
}) => /*#__PURE__*/_jsxDEV("div", {
  style: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px dashed #B23A2F",
    borderRadius: 9999,
    color: "#B23A2F",
    fontFamily: "'IBM Plex Mono', monospace",
    textTransform: "uppercase",
    letterSpacing: 2,
    fontSize: size === "sm" ? 8 : 10,
    padding: size === "sm" ? "2px 6px" : "4px 8px",
    transform: "rotate(-6deg)",
    userSelect: "none"
  },
  children: text
}, void 0, false);
const Btn = ({
  children,
  onClick,
  variant = "primary",
  full = true,
  disabled = false
}) => {
  const styles = {
    primary: {
      background: "#1B2A4A",
      color: "#FBF7EE"
    },
    accent: {
      background: "#E8A93B",
      color: "#1B2A4A"
    },
    ghost: {
      background: "transparent",
      color: "#1B2A4A",
      border: "1px solid rgba(27,42,74,0.3)"
    }
  };
  return /*#__PURE__*/_jsxDEV("button", {
    onClick: disabled ? undefined : onClick,
    style: {
      borderRadius: 8,
      fontWeight: 600,
      padding: "12px 16px",
      fontSize: 14,
      border: "none",
      width: full ? "100%" : "auto",
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? "default" : "pointer",
      ...styles[variant]
    },
    children: children
  }, void 0, false);
};
const Header = ({
  title,
  onBack
}) => /*#__PURE__*/_jsxDEV("div", {
  style: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "24px 20px 16px"
  },
  children: [onBack && /*#__PURE__*/_jsxDEV("button", {
    onClick: onBack,
    style: {
      background: "none",
      border: "none",
      color: "#1B2A4A",
      fontSize: 22,
      cursor: "pointer"
    },
    children: "‹"
  }, void 0, false), /*#__PURE__*/_jsxDEV("h1", {
    style: {
      fontFamily: "Fraunces, serif",
      fontSize: 18,
      fontWeight: 700,
      color: "#1B2A4A"
    },
    children: title
  }, void 0, false)]
}, void 0, true);
function Splash({
  onNext
}) {
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 32px",
      textAlign: "center"
    },
    children: [/*#__PURE__*/_jsxDEV("div", {
      style: {
        width: 64,
        height: 64,
        borderRadius: "50%",
        background: "#1B2A4A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
        fontSize: 28
      },
      children: "🎓"
    }, void 0, false), /*#__PURE__*/_jsxDEV("h1", {
      style: {
        fontFamily: "Fraunces, serif",
        fontSize: 30,
        fontWeight: 700,
        color: "#1B2A4A",
        marginBottom: 8
      },
      children: "Padhao"
    }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
      style: {
        color: "#5B6472",
        fontSize: 14,
        marginBottom: 4
      },
      children: "Home & group tutors — Chandigarh Tricity"
    }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
      style: {
        color: "#5B6472",
        fontSize: 12,
        marginBottom: 40
      },
      children: "Verified teachers. Verified students. No spam numbers."
    }, void 0, false), /*#__PURE__*/_jsxDEV(Btn, {
      onClick: onNext,
      variant: "accent",
      children: "Get Started"
    }, void 0, false)]
  }, void 0, true);
}
function RoleSelect({
  onSelect
}) {
  const roles = [{
    role: "teacher",
    label: "I want to teach",
    icon: "📖",
    sub: "List your subjects & rate"
  }, {
    role: "student",
    label: "I need a tutor",
    icon: "🎓",
    sub: "Post your requirement"
  }];
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 24px",
      gap: 16
    },
    children: [/*#__PURE__*/_jsxDEV("p", {
      style: {
        textAlign: "center",
        color: "#5B6472",
        fontSize: 11,
        marginBottom: 8,
        textTransform: "uppercase",
        letterSpacing: 1,
        fontFamily: "'IBM Plex Mono', monospace"
      },
      children: "Choose your role"
    }, void 0, false), roles.map(r => /*#__PURE__*/_jsxDEV("button", {
      onClick: () => onSelect(r.role),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "white",
        border: "1px solid rgba(27,42,74,0.15)",
        borderRadius: 12,
        padding: 16,
        textAlign: "left",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        cursor: "pointer"
      },
      children: [/*#__PURE__*/_jsxDEV("div", {
        style: {
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "#1B2A4A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: 20
        },
        children: r.icon
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        children: [/*#__PURE__*/_jsxDEV("div", {
          style: {
            fontWeight: 600,
            color: "#1B2A4A",
            fontSize: 14
          },
          children: r.label
        }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
          style: {
            fontSize: 12,
            color: "#5B6472"
          },
          children: r.sub
        }, void 0, false)]
      }, void 0, true)]
    }, r.role, true))]
  }, void 0, true);
}
function PhoneEntry({
  onNext,
  onBack
}) {
  const [phone, setPhone] = useState("");
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Verify your number",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 24px",
        flex: 1
      },
      children: [/*#__PURE__*/_jsxDEV("p", {
        style: {
          fontSize: 12,
          color: "#5B6472",
          marginBottom: 16
        },
        children: "We'll send a 4-digit OTP. Your number stays private and is never shown to other users."
      }, void 0, false), /*#__PURE__*/_jsxDEV("label", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: "#1B2A4A",
          display: "block",
          marginBottom: 4
        },
        children: "Mobile number"
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          alignItems: "center",
          border: "1px solid rgba(27,42,74,0.25)",
          borderRadius: 8,
          background: "white",
          padding: "10px 12px",
          marginBottom: 24
        },
        children: [/*#__PURE__*/_jsxDEV("span", {
          style: {
            fontSize: 14,
            color: "#5B6472",
            marginRight: 8,
            fontFamily: "'IBM Plex Mono', monospace"
          },
          children: "+91"
        }, void 0, false), /*#__PURE__*/_jsxDEV("input", {
          value: phone,
          onChange: e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)),
          placeholder: "98XXXXXXXX",
          style: {
            flex: 1,
            outline: "none",
            border: "none",
            fontSize: 14,
            background: "transparent",
            fontFamily: "'IBM Plex Mono', monospace"
          }
        }, void 0, false)]
      }, void 0, true), /*#__PURE__*/_jsxDEV(Btn, {
        variant: "accent",
        onClick: onNext,
        disabled: phone.length < 10,
        children: "Send OTP"
      }, void 0, false)]
    }, void 0, true)]
  }, void 0, true);
}
function OtpEntry({
  onNext,
  onBack
}) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const refs = [useRef(), useRef(), useRef(), useRef()];
  const filled = otp.every(d => d !== "");
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Enter OTP",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 24px",
        flex: 1
      },
      children: [/*#__PURE__*/_jsxDEV("p", {
        style: {
          fontSize: 12,
          color: "#5B6472",
          marginBottom: 24
        },
        children: "Sent to +91 9XXXXXXXX0. (Demo: enter any 4 digits)"
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          gap: 12,
          justifyContent: "center",
          marginBottom: 32
        },
        children: otp.map((d, i) => /*#__PURE__*/_jsxDEV("input", {
          ref: refs[i],
          value: d,
          maxLength: 1,
          onChange: e => {
            const v = e.target.value.replace(/\D/g, "");
            const next = [...otp];
            next[i] = v;
            setOtp(next);
            if (v && i < 3) refs[i + 1].current?.focus();
          },
          style: {
            width: 48,
            height: 56,
            textAlign: "center",
            fontSize: 20,
            fontFamily: "'IBM Plex Mono', monospace",
            border: "2px solid rgba(27,42,74,0.25)",
            borderRadius: 8,
            outline: "none",
            background: "white"
          }
        }, i, false))
      }, void 0, false), /*#__PURE__*/_jsxDEV(Btn, {
        variant: "accent",
        onClick: onNext,
        disabled: !filled,
        children: "Verify & Continue"
      }, void 0, false)]
    }, void 0, true)]
  }, void 0, true);
}
function TeacherRegister({
  onNext,
  onBack
}) {
  const [subjects, setSubjects] = useState([]);
  const toggle = s => setSubjects(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);
  const opts = ["Maths (10-12)", "Physics", "Chemistry", "English", "Guitar", "Spoken English", "NEET Prep"];
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Your teaching profile",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 24px",
        flex: 1,
        paddingBottom: 16
      },
      children: [/*#__PURE__*/_jsxDEV("label", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: "#1B2A4A",
          display: "block",
          marginBottom: 8
        },
        children: "Subjects you teach"
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20
        },
        children: opts.map(s => /*#__PURE__*/_jsxDEV("button", {
          onClick: () => toggle(s),
          style: {
            fontSize: 12,
            padding: "6px 12px",
            borderRadius: 9999,
            cursor: "pointer",
            border: subjects.includes(s) ? "1px solid #1B2A4A" : "1px solid rgba(27,42,74,0.25)",
            background: subjects.includes(s) ? "#1B2A4A" : "transparent",
            color: subjects.includes(s) ? "white" : "#1B2A4A"
          },
          children: s
        }, s, false))
      }, void 0, false), /*#__PURE__*/_jsxDEV("label", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: "#1B2A4A",
          display: "block",
          marginBottom: 4
        },
        children: "Rate per hour (₹)"
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          alignItems: "center",
          border: "1px solid rgba(27,42,74,0.25)",
          borderRadius: 8,
          background: "white",
          padding: "8px 12px",
          marginBottom: 20
        },
        children: [/*#__PURE__*/_jsxDEV("span", {
          style: {
            color: "#5B6472",
            marginRight: 4
          },
          children: "₹"
        }, void 0, false), /*#__PURE__*/_jsxDEV("input", {
          defaultValue: "300 – 500",
          style: {
            flex: 1,
            outline: "none",
            border: "none",
            fontSize: 14,
            background: "transparent",
            fontFamily: "'IBM Plex Mono', monospace"
          }
        }, void 0, false), /*#__PURE__*/_jsxDEV("span", {
          style: {
            fontSize: 12,
            color: "#5B6472"
          },
          children: "/hr"
        }, void 0, false)]
      }, void 0, true), /*#__PURE__*/_jsxDEV("label", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: "#1B2A4A",
          display: "block",
          marginBottom: 4
        },
        children: "Qualification & experience"
      }, void 0, false), /*#__PURE__*/_jsxDEV("textarea", {
        defaultValue: "M.Sc Physics, Panjab University · 6 years teaching Class 10-12",
        rows: 2,
        style: {
          width: "100%",
          border: "1px solid rgba(27,42,74,0.25)",
          borderRadius: 8,
          background: "white",
          padding: "8px 12px",
          fontSize: 14,
          marginBottom: 20,
          outline: "none",
          resize: "none"
        }
      }, void 0, false), /*#__PURE__*/_jsxDEV("label", {
        style: {
          fontSize: 12,
          fontWeight: 600,
          color: "#1B2A4A",
          display: "block",
          marginBottom: 4
        },
        children: "Area"
      }, void 0, false), /*#__PURE__*/_jsxDEV("select", {
        style: {
          width: "100%",
          border: "1px solid rgba(27,42,74,0.25)",
          borderRadius: 8,
          background: "white",
          padding: "8px 12px",
          fontSize: 14,
          marginBottom: 24,
          outline: "none"
        },
        children: [/*#__PURE__*/_jsxDEV("option", {
          children: "Sector 34, Chandigarh"
        }, void 0, false), /*#__PURE__*/_jsxDEV("option", {
          children: "Phase 7, Mohali"
        }, void 0, false), /*#__PURE__*/_jsxDEV("option", {
          children: "Sector 15, Panchkula"
        }, void 0, false), /*#__PURE__*/_jsxDEV("option", {
          children: "Zirakpur (VIP Road)"
        }, void 0, false)]
      }, void 0, true), /*#__PURE__*/_jsxDEV(Btn, {
        variant: "accent",
        onClick: onNext,
        disabled: subjects.length === 0,
        children: "Continue to ID verification"
      }, void 0, false)]
    }, void 0, true)]
  }, void 0, true);
}
function KycScreen({
  onNext,
  onBack
}) {
  const [step, setStep] = useState("consent");
  useEffect(() => {
    if (step === "verifying") {
      const t = setTimeout(() => setStep("done"), 1600);
      return () => clearTimeout(t);
    }
  }, [step]);
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Identity verification",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 24px",
        flex: 1,
        display: "flex",
        flexDirection: "column"
      },
      children: [step === "consent" && /*#__PURE__*/_jsxDEV(_Fragment, {
        children: [/*#__PURE__*/_jsxDEV("div", {
          style: {
            background: "white",
            border: "1px solid rgba(27,42,74,0.15)",
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            display: "flex",
            gap: 12
          },
          children: [/*#__PURE__*/_jsxDEV("div", {
            style: {
              fontSize: 20
            },
            children: "🛡️"
          }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
            style: {
              fontSize: 12,
              color: "#5B6472",
              lineHeight: 1.5
            },
            children: ["We verify identity via ", /*#__PURE__*/_jsxDEV("b", {
              children: "DigiLocker"
            }, void 0, false), " — your Aadhaar number is never stored on our servers, only a verified-yes/no confirmation. You may also use PAN or Driving Licence."]
          }, void 0, true)]
        }, void 0, true), /*#__PURE__*/_jsxDEV(Btn, {
          variant: "primary",
          onClick: () => setStep("verifying"),
          children: "Verify via DigiLocker"
        }, void 0, false)]
      }, void 0, true), step === "verifying" && /*#__PURE__*/_jsxDEV("div", {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12
        },
        children: [/*#__PURE__*/_jsxDEV("div", {
          style: {
            width: 40,
            height: 40,
            border: "4px solid rgba(27,42,74,0.2)",
            borderTopColor: "#E8A93B",
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }
        }, void 0, false), /*#__PURE__*/_jsxDEV("style", {
          children: "@keyframes spin{to{transform:rotate(360deg)}}"
        }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
          style: {
            fontSize: 12,
            color: "#5B6472"
          },
          children: "Confirming with DigiLocker…"
        }, void 0, false)]
      }, void 0, true), step === "done" && /*#__PURE__*/_jsxDEV("div", {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16
        },
        children: [/*#__PURE__*/_jsxDEV(Stamp, {
          text: "ID Verified"
        }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
          style: {
            fontSize: 14,
            color: "#1B2A4A",
            fontWeight: 600
          },
          children: "You're verified!"
        }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
          style: {
            fontSize: 12,
            color: "#5B6472",
            textAlign: "center",
            padding: "0 16px"
          },
          children: "A verified badge now shows on your profile — this alone increases student trust and reply rate."
        }, void 0, false), /*#__PURE__*/_jsxDEV(Btn, {
          variant: "accent",
          onClick: onNext,
          children: "Go to my dashboard"
        }, void 0, false)]
      }, void 0, true)]
    }, void 0, true)]
  }, void 0, true);
}
function TeacherDashboard({
  onOpenChat,
  onBack
}) {
  const leads = [{
    name: "Priya S.",
    area: "Sector 34",
    subject: "Class 10 Maths",
    budget: "₹350/hr"
  }, {
    name: "Rohit M.",
    area: "Mohali Ph. 7",
    subject: "Physics — NEET",
    budget: "₹500/hr"
  }];
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Student requirements near you",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 20px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        paddingBottom: 16
      },
      children: [/*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 8
        },
        children: [/*#__PURE__*/_jsxDEV(Stamp, {
          text: "ID Verified",
          size: "sm"
        }, void 0, false), /*#__PURE__*/_jsxDEV("span", {
          style: {
            fontSize: 12,
            color: "#5B6472"
          },
          children: "Your profile is live"
        }, void 0, false)]
      }, void 0, true), leads.map((l, i) => /*#__PURE__*/_jsxDEV("div", {
        style: {
          background: "white",
          border: "1px solid rgba(27,42,74,0.15)",
          borderRadius: 12,
          padding: 16,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
        },
        children: [/*#__PURE__*/_jsxDEV("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 4
          },
          children: [/*#__PURE__*/_jsxDEV("span", {
            style: {
              fontWeight: 600,
              fontSize: 14,
              color: "#1B2A4A"
            },
            children: l.name
          }, void 0, false), /*#__PURE__*/_jsxDEV("span", {
            style: {
              fontSize: 12,
              fontFamily: "'IBM Plex Mono', monospace",
              color: "#5B6472"
            },
            children: ["📍 ", l.area]
          }, void 0, true)]
        }, void 0, true), /*#__PURE__*/_jsxDEV("p", {
          style: {
            fontSize: 12,
            color: "#5B6472",
            marginBottom: 8
          },
          children: [l.subject, " · Budget ", l.budget]
        }, void 0, true), /*#__PURE__*/_jsxDEV("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [/*#__PURE__*/_jsxDEV("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 4,
              color: "#5B6472",
              fontSize: 12
            },
            children: "🔒 Contact hidden"
          }, void 0, false), /*#__PURE__*/_jsxDEV("button", {
            onClick: onOpenChat,
            style: {
              fontSize: 12,
              fontWeight: 600,
              color: "#1B2A4A",
              background: "none",
              border: "none",
              textDecoration: "underline",
              cursor: "pointer"
            },
            children: "Message"
          }, void 0, false)]
        }, void 0, true)]
      }, i, true))]
    }, void 0, true)]
  }, void 0, true);
}
function ChatScreen({
  onPaywall,
  onBack,
  unlocked
}) {
  const [messages, setMessages] = useState([{
    from: "them",
    text: "Hi! Are you available for Class 10 Maths, evenings?"
  }]);
  const [input, setInput] = useState("");
  const [blocked, setBlocked] = useState(false);
  const containsPhone = t => {
    const digitsOnly = t.replace(/\D/g, "");
    return digitsOnly.length >= 8;
  };
  const send = () => {
    if (!input.trim()) return;
    if (containsPhone(input) && !unlocked) {
      setBlocked(true);
      setTimeout(() => setBlocked(false), 3500);
      return;
    }
    setMessages(m => [...m, {
      from: "me",
      text: input
    }]);
    setInput("");
    setTimeout(() => setMessages(m => [...m, {
      from: "them",
      text: "Great, let's fix timing! 🙂"
    }]), 700);
  };
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Priya S.",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        padding: "0 20px 12px",
        overflow: "hidden"
      },
      children: [/*#__PURE__*/_jsxDEV("div", {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          overflowY: "auto",
          marginBottom: 8
        },
        children: [messages.map((m, i) => /*#__PURE__*/_jsxDEV("div", {
          style: {
            display: "flex",
            justifyContent: m.from === "me" ? "flex-end" : "flex-start"
          },
          children: /*#__PURE__*/_jsxDEV("div", {
            style: {
              fontSize: 12,
              borderRadius: 16,
              padding: "8px 12px",
              maxWidth: "75%",
              background: m.from === "me" ? "#1B2A4A" : "white",
              color: m.from === "me" ? "white" : "#1B2A4A",
              border: m.from === "me" ? "none" : "1px solid rgba(27,42,74,0.15)"
            },
            children: m.text
          }, void 0, false)
        }, i, false)), unlocked && /*#__PURE__*/_jsxDEV("div", {
          style: {
            display: "flex",
            justifyContent: "center"
          },
          children: /*#__PURE__*/_jsxDEV("div", {
            style: {
              fontSize: 10,
              fontFamily: "'IBM Plex Mono', monospace",
              background: "rgba(232,169,59,0.2)",
              color: "#8a6a1f",
              borderRadius: 9999,
              padding: "4px 12px",
              display: "flex",
              alignItems: "center",
              gap: 4
            },
            children: "📞 Direct number unlocked: 98xxx-xx210 (masked)"
          }, void 0, false)
        }, void 0, false)]
      }, void 0, true), blocked && /*#__PURE__*/_jsxDEV("div", {
        style: {
          background: "rgba(178,58,47,0.1)",
          border: "1px solid rgba(178,58,47,0.3)",
          borderRadius: 8,
          padding: "8px 12px",
          marginBottom: 8,
          fontSize: 12,
          color: "#B23A2F",
          display: "flex",
          alignItems: "center",
          gap: 8
        },
        children: ["🔒 Phone numbers can't be shared in chat.", /*#__PURE__*/_jsxDEV("button", {
          onClick: onPaywall,
          style: {
            background: "none",
            border: "none",
            color: "#B23A2F",
            textDecoration: "underline",
            fontWeight: 600,
            marginLeft: "auto",
            cursor: "pointer",
            fontSize: 12,
            flexShrink: 0
          },
          children: "Unlock contact"
        }, void 0, false)]
      }, void 0, true), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8
        },
        children: [/*#__PURE__*/_jsxDEV("input", {
          value: input,
          onChange: e => setInput(e.target.value),
          onKeyDown: e => e.key === "Enter" && send(),
          placeholder: "Type a message…",
          style: {
            flex: 1,
            border: "1px solid rgba(27,42,74,0.25)",
            borderRadius: 9999,
            padding: "8px 16px",
            fontSize: 14,
            outline: "none",
            background: "white"
          }
        }, void 0, false), /*#__PURE__*/_jsxDEV("button", {
          onClick: send,
          style: {
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#1B2A4A",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            cursor: "pointer",
            color: "#E8A93B"
          },
          children: "➤"
        }, void 0, false)]
      }, void 0, true), /*#__PURE__*/_jsxDEV("p", {
        style: {
          fontSize: 10,
          color: "#5B6472",
          textAlign: "center",
          marginTop: 8
        },
        children: "Try typing a phone number to see the filter in action."
      }, void 0, false)]
    }, void 0, true)]
  }, void 0, true);
}
function Paywall({
  onUnlock,
  onBack
}) {
  const [selected, setSelected] = useState("pro");
  const plans = [{
    id: "starter",
    name: "Starter",
    price: "₹149/mo",
    desc: "5 student unlocks"
  }, {
    id: "pro",
    name: "Pro",
    price: "₹399/mo",
    desc: "20 unlocks · top of search",
    tag: "Most popular"
  }, {
    id: "institute",
    name: "Institute",
    price: "₹999/mo",
    desc: "Unlimited · multi-tutor"
  }];
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column"
    },
    children: [/*#__PURE__*/_jsxDEV(Header, {
      title: "Unlock contact details",
      onBack: onBack
    }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
      style: {
        padding: "0 20px",
        flex: 1
      },
      children: [/*#__PURE__*/_jsxDEV("p", {
        style: {
          fontSize: 12,
          color: "#5B6472",
          marginBottom: 20
        },
        children: "Choose a membership to message & call students directly."
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginBottom: 24
        },
        children: plans.map(p => /*#__PURE__*/_jsxDEV("button", {
          onClick: () => setSelected(p.id),
          style: {
            textAlign: "left",
            borderRadius: 12,
            padding: 16,
            position: "relative",
            cursor: "pointer",
            border: selected === p.id ? "2px solid #E8A93B" : "2px solid rgba(27,42,74,0.15)",
            background: selected === p.id ? "rgba(232,169,59,0.1)" : "white"
          },
          children: [p.tag && /*#__PURE__*/_jsxDEV("span", {
            style: {
              position: "absolute",
              top: -8,
              right: 12,
              fontSize: 9,
              background: "#1B2A4A",
              color: "white",
              padding: "2px 8px",
              borderRadius: 9999,
              fontFamily: "'IBM Plex Mono', monospace"
            },
            children: p.tag
          }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            },
            children: [/*#__PURE__*/_jsxDEV("span", {
              style: {
                fontWeight: 600,
                fontSize: 14,
                color: "#1B2A4A"
              },
              children: p.name
            }, void 0, false), /*#__PURE__*/_jsxDEV("span", {
              style: {
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 14,
                color: "#1B2A4A"
              },
              children: p.price
            }, void 0, false)]
          }, void 0, true), /*#__PURE__*/_jsxDEV("p", {
            style: {
              fontSize: 12,
              color: "#5B6472",
              marginTop: 4
            },
            children: p.desc
          }, void 0, false)]
        }, p.id, true))
      }, void 0, false), /*#__PURE__*/_jsxDEV(Btn, {
        variant: "accent",
        onClick: onUnlock,
        children: "Pay & Unlock"
      }, void 0, false), /*#__PURE__*/_jsxDEV("p", {
        style: {
          fontSize: 10,
          color: "#5B6472",
          textAlign: "center",
          marginTop: 12
        },
        children: "Secured by Razorpay · UPI, cards, netbanking"
      }, void 0, false)]
    }, void 0, true)]
  }, void 0, true);
}
function App() {
  const [screen, setScreen] = useState("splash");
  const [role, setRole] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const history = useRef([]);
  const go = s => {
    history.current.push(screen);
    setScreen(s);
  };
  const back = () => {
    const prev = history.current.pop();
    setScreen(prev || "splash");
  };
  return /*#__PURE__*/_jsxDEV("div", {
    style: {
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#EDEAE1",
      padding: 16
    },
    children: /*#__PURE__*/_jsxDEV("div", {
      style: {
        position: "relative",
        background: "#FBF7EE",
        borderRadius: 32,
        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
        overflow: "hidden",
        border: "8px solid #1B2A4A",
        width: 375,
        maxWidth: "100%",
        height: 720,
        maxHeight: "92vh"
      },
      children: [/*#__PURE__*/_jsxDEV("div", {
        style: {
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 112,
          height: 20,
          background: "#1B2A4A",
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,
          zIndex: 10
        }
      }, void 0, false), /*#__PURE__*/_jsxDEV("div", {
        style: {
          height: "100%"
        },
        children: /*#__PURE__*/_jsxDEV(NotebookBg, {
          children: [screen === "splash" && /*#__PURE__*/_jsxDEV(Splash, {
            onNext: () => go("role")
          }, void 0, false), screen === "role" && /*#__PURE__*/_jsxDEV(RoleSelect, {
            onSelect: r => {
              setRole(r);
              go("phone");
            }
          }, void 0, false), screen === "phone" && /*#__PURE__*/_jsxDEV(PhoneEntry, {
            onNext: () => go("otp"),
            onBack: back
          }, void 0, false), screen === "otp" && /*#__PURE__*/_jsxDEV(OtpEntry, {
            onNext: () => go(role === "teacher" ? "teacherReg" : "kyc"),
            onBack: back
          }, void 0, false), screen === "teacherReg" && /*#__PURE__*/_jsxDEV(TeacherRegister, {
            onNext: () => go("kyc"),
            onBack: back
          }, void 0, false), screen === "kyc" && /*#__PURE__*/_jsxDEV(KycScreen, {
            onNext: () => go("dashboard"),
            onBack: back
          }, void 0, false), screen === "dashboard" && /*#__PURE__*/_jsxDEV(TeacherDashboard, {
            onOpenChat: () => go("chat"),
            onBack: back
          }, void 0, false), screen === "chat" && /*#__PURE__*/_jsxDEV(ChatScreen, {
            onPaywall: () => go("paywall"),
            onBack: back,
            unlocked: unlocked
          }, void 0, false), screen === "paywall" && /*#__PURE__*/_jsxDEV(Paywall, {
            onUnlock: () => {
              setUnlocked(true);
              go("chat");
            },
            onBack: back
          }, void 0, false)]
        }, void 0, true)
      }, void 0, false)]
    }, void 0, true)
  }, void 0, false);
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/_jsxDEV(App, {}, void 0, false));
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}