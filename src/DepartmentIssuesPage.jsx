import React from "react";
import "./styles.css";


const issues = [
  {
    id: 1,
    title: "Problem Title",
    description: "Short description of the issue goes here...",
  },
  {
    id: 2,
    title: "Problem Title",
    description: "Short description of the issue goes here...",
  },
  {
    id: 3,
    title: "Problem Title",
    description: "Short description of the issue goes here...",
  },
  {
    id: 4,
    title: "Problem Title",
    description: "Short description of the issue goes here...",
  },
];

function BackIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M27 9L14 21L27 33"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 21H35"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="6"
        width="20"
        height="24"
        rx="3"
        stroke="#1746AD"
        strokeWidth="2.5"
      />
      <rect
        x="12"
        y="3"
        width="10"
        height="6"
        rx="2"
        fill="#E9F1FF"
        stroke="#1746AD"
        strokeWidth="2.5"
      />
      <path
        d="M12 15H22"
        stroke="#1746AD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 20H22"
        stroke="#1746AD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 25H18"
        stroke="#1746AD"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ImagePlaceholder() {
  return (
    <div className="image-placeholder" aria-label="Issue image placeholder">
      <svg
        width="54"
        height="54"
        viewBox="0 0 54 54"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="7"
          y="8"
          width="40"
          height="36"
          rx="5"
          stroke="#8B8178"
          strokeWidth="3"
        />
        <circle cx="19" cy="20" r="4" fill="#8B8178" />
        <path
          d="M12 38L24 27L31 34L36 29L44 38"
          stroke="#8B8178"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 6L21 16L11 26"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const handleBack = () => {
    window.history.back();
  };

  const handleIssueClick = (issue) => {
    console.log("Selected issue:", issue);
    // Replace this with your navigation logic.
    // Example:
    // navigate(`/issues/${issue.id}`);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html,
        body,
        #root {
          min-height: 100%;
          margin: 0;
        }

        body {
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
          background: #f4f8ff;
          color: #ffffff;
        }

        button {
          font: inherit;
        }

        .page {
          min-height: 100vh;
          overflow-x: hidden;
          background:
            radial-gradient(
              circle at 7% 91%,
              rgba(23, 70, 173, 0.055) 0,
              rgba(23, 70, 173, 0.055) 125px,
              transparent 126px
            ),
            radial-gradient(
              circle at 96% 15%,
              rgba(23, 70, 173, 0.05) 0,
              rgba(23, 70, 173, 0.05) 115px,
              transparent 116px
            ),
            #f4f8ff;
        }

        .header {
          position: relative;
          min-height: 134px;
          display: flex;
          align-items: center;
          padding: 0 42px;
          overflow: hidden;
          border-radius: 0 0 24px 24px;
          background: #1746ad;
          box-shadow:
            0 12px 28px rgba(23, 70, 173, 0.22),
            0 3px 8px rgba(15, 45, 110, 0.12);
        }

        .header::after {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          right: -135px;
          top: -275px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow:
            0 0 0 70px rgba(255, 255, 255, 0.025),
            0 0 0 140px rgba(255, 255, 255, 0.018);
          pointer-events: none;
        }

        .header-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 26px;
        }

        .back-button {
          width: 48px;
          height: 48px;
          padding: 3px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 14px;
          background: transparent;
          cursor: pointer;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .back-button:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateX(-2px);
        }

        .back-button:active {
          transform: scale(0.96);
        }

        .header-divider {
          width: 2px;
          height: 48px;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 99px;
        }

        .department-name {
          margin: 0;
          font-size: clamp(30px, 4vw, 48px);
          line-height: 1;
          font-weight: 700;
          letter-spacing: -1px;
          color: #ffffff;
        }

        .content {
          width: min(1240px, calc(100% - 64px));
          margin: 52px auto 70px;
        }

        .issues-panel {
          position: relative;
          padding: 62px 44px 40px;
          border-radius: 28px;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow:
            0 24px 55px rgba(44, 82, 139, 0.14),
            0 7px 18px rgba(44, 82, 139, 0.07),
            inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        .section-label {
          position: absolute;
          left: 38px;
          top: -1px;
          min-height: 66px;
          padding: 0 34px;
          display: flex;
          align-items: center;
          gap: 17px;
          border-radius: 26px 26px 0 0;
          background: #e9f1ff;
          color: #1746ad;
          box-shadow:
            0 10px 25px rgba(23, 70, 173, 0.09),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .section-label span {
          font-size: 23px;
          line-height: 1;
          font-weight: 700;
          white-space: nowrap;
        }

        .issue-list {
          display: grid;
          gap: 28px;
        }

        .issue-card {
          width: 100%;
          min-height: 150px;
          display: flex;
          align-items: center;
          gap: 44px;
          padding: 20px 28px 20px 30px;
          border: 1px solid rgba(0, 0, 0, 0.16);
          border-radius: 22px;
          background: #ef8f2d;
          color: #ffffff;
          box-shadow:
            0 12px 22px rgba(239, 143, 45, 0.22),
            0 4px 8px rgba(75, 54, 31, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.18);
          cursor: pointer;
          text-align: left;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .issue-card:hover {
          transform: translateY(-3px);
          box-shadow:
            0 18px 30px rgba(239, 143, 45, 0.27),
            0 6px 10px rgba(75, 54, 31, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.18);
        }

        .issue-card:active {
          transform: translateY(0);
        }

        .image-placeholder {
          flex: 0 0 130px;
          width: 130px;
          height: 100px;
          display: grid;
          place-items: center;
          border-radius: 18px;
          background: #fff1e2;
          border: 1px solid rgba(139, 129, 120, 0.12);
          box-shadow:
            inset 0 1px 2px rgba(255, 255, 255, 0.9),
            0 5px 12px rgba(90, 58, 28, 0.09);
        }

        .issue-divider {
          width: 2px;
          height: 72px;
          flex: 0 0 2px;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.72);
        }

        .issue-info {
          min-width: 0;
          flex: 1;
        }

        .issue-title {
          margin: 0 0 7px;
          color: #ffffff;
          font-size: 25px;
          line-height: 1.2;
          font-weight: 700;
        }

        .issue-description {
          margin: 0;
          color: #ffffff;
          font-size: 17px;
          line-height: 1.45;
          font-weight: 400;
          opacity: 0.98;
        }

        .issue-arrow {
          flex: 0 0 32px;
          display: grid;
          place-items: center;
          margin-left: 10px;
        }

        @media (max-width: 800px) {
          .header {
            min-height: 105px;
            padding: 0 22px;
          }

          .header-content {
            gap: 16px;
          }

          .header-divider {
            height: 38px;
          }

          .department-name {
            font-size: 31px;
          }

          .content {
            width: min(100% - 28px, 650px);
            margin-top: 42px;
          }

          .issues-panel {
            padding: 58px 20px 25px;
            border-radius: 23px;
          }

          .section-label {
            left: 20px;
            min-height: 58px;
            padding: 0 21px;
            gap: 11px;
            border-radius: 20px 20px 0 0;
          }

          .section-label span {
            font-size: 18px;
          }

          .issue-list {
            gap: 19px;
          }

          .issue-card {
            min-height: 126px;
            gap: 17px;
            padding: 15px 18px 15px 16px;
            border-radius: 18px;
          }

          .image-placeholder {
            flex-basis: 92px;
            width: 92px;
            height: 82px;
            border-radius: 14px;
          }

          .image-placeholder svg {
            width: 42px;
            height: 42px;
          }

          .issue-divider {
            height: 62px;
          }

          .issue-title {
            font-size: 19px;
          }

          .issue-description {
            font-size: 14px;
          }

          .issue-arrow {
            margin-left: 0;
            flex-basis: 25px;
          }

          .issue-arrow svg {
            width: 25px;
            height: 25px;
          }
        }

        @media (max-width: 500px) {
          .header {
            min-height: 88px;
            border-radius: 0 0 18px 18px;
          }

          .back-button {
            width: 39px;
            height: 39px;
          }

          .back-button svg {
            width: 34px;
            height: 34px;
          }

          .header-divider {
            height: 34px;
          }

          .department-name {
            font-size: 24px;
            letter-spacing: -0.5px;
          }

          .content {
            width: calc(100% - 20px);
            margin: 34px auto 40px;
          }

          .issues-panel {
            padding: 52px 12px 17px;
          }

          .section-label {
            left: 13px;
            min-height: 52px;
            padding: 0 15px;
          }

          .section-label svg {
            width: 28px;
            height: 28px;
          }

          .section-label span {
            font-size: 16px;
          }

          .issue-card {
            min-height: 106px;
            gap: 11px;
            padding: 11px 10px;
          }

          .image-placeholder {
            flex-basis: 72px;
            width: 72px;
            height: 70px;
          }

          .image-placeholder svg {
            width: 34px;
            height: 34px;
          }

          .issue-divider {
            height: 54px;
          }

          .issue-title {
            margin-bottom: 4px;
            font-size: 16px;
          }

          .issue-description {
            font-size: 12px;
            line-height: 1.3;
          }

          .issue-arrow {
            flex-basis: 20px;
          }

          .issue-arrow svg {
            width: 22px;
            height: 22px;
          }
        }
      `}</style>

      <main className="page">
        <header className="header">
          <div className="header-content">
            <button
              className="back-button"
              type="button"
              onClick={handleBack}
              aria-label="Go back"
            >
              <BackIcon />
            </button>

            <div className="header-divider" />

            <h1 className="department-name">DepartmentName</h1>
          </div>
        </header>

        <section className="content">
          <div className="issues-panel">
            <div className="section-label">
              <ClipboardIcon />
              <span>Issues to be resolved</span>
            </div>

            <div className="issue-list">
              {issues.map((issue) => (
                <button
                  key={issue.id}
                  className="issue-card"
                  type="button"
                  onClick={() => handleIssueClick(issue)}
                >
                  <ImagePlaceholder />

                  <div className="issue-divider" />

                  <div className="issue-info">
                    <h2 className="issue-title">{issue.title}</h2>
                    <p className="issue-description">{issue.description}</p>
                  </div>

                  <div className="issue-arrow">
                    <ChevronIcon />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
